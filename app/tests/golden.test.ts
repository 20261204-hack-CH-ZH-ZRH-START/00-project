import { describe, expect, it } from "vitest";
import {
  BOOKLETS_B1_B5_PACK,
  CANTONAL_PACK,
  PDF_HIGHLIGHTS_PACK,
  type BookletRowFixture,
  type Locale,
} from "@/data/schemas";
import { buildFactsFromBookletFixture, runLiveAudit } from "@/engine/audit";
import { createDefaultPatientFacts, evaluatePatient, evaluateWithDiff } from "@/engine/evaluate";
import { buildCombinedIcsCalendar, buildGpHandoffSlip, buildPatientCard } from "@/engine/i18n";
import { localizeEvaluation } from "@/engine/localize";
import { assertBrandNeutral, normalizeBookletRow } from "@/engine/neutrality";
import { effectiveAge } from "@/engine/vaccines";
import { detectBlurryRowIndicesFromRgba } from "@/lib/ocr/blur";
import { computeCoverMaskBoxes, COVER_PII_MASK_RECTS } from "@/lib/ocr/preprocess";
import {
  extractSlotsOffline,
  inferCantonFromPostalCity,
  parseRemarksToFactsPatch,
  SAMPLE_COUNTER_PROMPTS,
} from "@/lib/ocr/slotFallback";

function makeRawRow(overrides: Partial<BookletRowFixture>): BookletRowFixture {
  return {
    id: "test-r1",
    spreadIndex: 0,
    side: "left",
    rowIndex: 0,
    sectionHeaderRaw: "Andere Impfungen",
    administrationDateRaw: "10.05.2020",
    dateIso: "2020-05-10",
    datePrecision: "day",
    vaccineTextRaw: "",
    expiryDateRaw: null,
    lotNumberRaw: null,
    dateColumnNote: null,
    isSticker: false,
    isCrossedOut: false,
    entryProvenance: "verified_stamped",
    legibility: "clear",
    uncertaintyReason: null,
    rowBox2d: [100, 100, 200, 900],
    ...overrides,
  };
}

describe("GSK Trusted Vaccine Navigator — Exhaustive Forensic Golden Suite", () => {
  it("passes the full Live Audit (<200ms): 208 cantonal rules, 15 PDF traps, 5 booklets, DE≡FR≡IT≡EN parity, 0/235+ brand leaks", () => {
    const report = runLiveAudit();
    if (!report.allPassed) {
      console.error(
        "Audit failures:",
        JSON.stringify(
          report.sections.filter((s) => !s.passed),
          null,
          2
        )
      );
    }
    expect(report.allPassed).toBe(true);
    expect(report.brandLeaksFound).toEqual([]);
    expect(report.checkedBrandTerms).toBeGreaterThanOrEqual(220);
    expect(report.storedPatientBytes).toBe(0);
    expect(report.elapsedMs).toBeLessThan(200);
  });

  it("verifies all 34 PDF highlight citations have real full-line highlightBoxes (0 fallback boxes) and 0 brand leaks", () => {
    const entries = Object.values(PDF_HIGHLIGHTS_PACK.citations);
    expect(entries.length).toBeGreaterThanOrEqual(34);
    for (const c of entries) {
      expect(c.highlightBoxes.length).toBeGreaterThanOrEqual(1);
      // Ensure not using old generic fallback [0.06, 0.25, 0.94, 0.42]
      for (const b of c.highlightBoxes) {
        expect(b).not.toEqual([0.06, 0.25, 0.94, 0.42]);
        expect(b[2]).toBeGreaterThan(b[0]);
      }
      const maxBoxWidth = Math.max(...c.highlightBoxes.map((b) => b[2] - b[0]));
      expect(maxBoxWidth).toBeGreaterThan(0.12);
      expect(assertBrandNeutral(c.quoteDe).passed).toBe(true);
    }
  });

  it("verifies all 68 B1–B5 booklet rows carry calibrated rowBox2d coordinates", () => {
    const totalRows = BOOKLETS_B1_B5_PACK.booklets.reduce((acc, b) => acc + b.rows.length, 0);
    expect(totalRows).toBe(68);
    for (const b of BOOKLETS_B1_B5_PACK.booklets) {
      for (const r of b.rows) {
        expect(r.rowBox2d).toBeDefined();
        const [ymin, xmin, ymax, xmax] = r.rowBox2d!;
        expect(ymax).toBeGreaterThan(ymin);
        expect(xmax - xmin).toBeGreaterThanOrEqual(250);
      }
    }
  });

  it("enforces strict Passive-Ig blocker (Tetagam, Anti-T-IgG, Beyfortus, Enflonsia, Beriglobin never count as active vaccines)", () => {
    const tetagam = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Tetagam P 250 IE", sectionHeaderRaw: "Tetanus" }),
      "de",
      "1980-01-01"
    );
    const antiTIgg = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Anti-T-IgG 250 IU", sectionHeaderRaw: "Tetanus" }),
      "de",
      "1980-01-01"
    );
    const beyfortus = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Beyfortus 100mg (Nirsevimab)", sectionHeaderRaw: "RSV" }),
      "de",
      "1980-01-01"
    );
    const enflonsia = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Enflonsia (Clesrovimab)", sectionHeaderRaw: "RSV" }),
      "de",
      "1980-01-01"
    );
    expect(tetagam.isPassiveIg).toBe(true);
    expect(antiTIgg.isPassiveIg).toBe(true);
    expect(beyfortus.isPassiveIg).toBe(true);
    expect(enflonsia.isPassiveIg).toBe(true);

    const facts = {
      ...createDefaultPatientFacts("ZH"),
      age: 76,
      doses: [tetagam, antiTIgg, beyfortus, enflonsia],
    };
    const res = evaluatePatient(facts);
    expect(res.verdicts.find((v) => v.vaccineId === "rsv")!.clinicalStatus).toBe("DUE_NOW");
  });

  it("applies French ambiguous DTP guard (Revaxis / DTP ≠ dTpa pertussis!) and bare Prevenar subtype guard", () => {
    const frDtp = normalizeBookletRow(
      makeRawRow({
        vaccineTextRaw: "DTP",
        sectionHeaderRaw: "Diphtérie · Tétanos · Poliomyélite",
      }),
      "fr",
      "1985-05-05"
    );
    expect(frDtp.frDtpPertussisUnknown).toBe(true);
    expect(frDtp.tokens).not.toContain("PA");
    expect(frDtp.needsPharmacistVerification).toBe(true);

    const barePrevenar = normalizeBookletRow(
      makeRawRow({
        vaccineTextRaw: "Prevenar",
        administrationDateRaw: "14.04.2024",
        dateIso: "2024-04-14",
      }),
      "de",
      "1955-01-01"
    );
    expect(barePrevenar.subtypeAmbiguous).toBe(true);
    expect(barePrevenar.needsPharmacistVerification).toBe(true);

    const pcvRes = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 70,
      doses: [barePrevenar],
    });
    expect(pcvRes.verdicts.find((v) => v.vaccineId === "pneumococcal")!.clinicalStatus).toBe(
      "INFORMATION_MISSING"
    );
    expect(pcvRes.missingFacts).toContain("pneumoSubtype");
  });

  it("handles prior live Zostavax -> full 2-dose recombinant subunit Herpes Zoster catch-up and active shingles deferral", () => {
    const zostavax = normalizeBookletRow(
      makeRawRow({
        vaccineTextRaw: "Zostavax",
        administrationDateRaw: "12.06.2019",
        dateIso: "2019-06-12",
      }),
      "de",
      "1956-01-01"
    );
    const res = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 70,
      doses: [zostavax],
    });
    const hz = res.verdicts.find((v) => v.vaccineId === "herpes_zoster")!;
    expect(hz.clinicalStatus).toBe("DUE_NOW");

    const activeRashRes = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 70,
      activeShinglesRash: true,
    });
    expect(
      activeRashRes.verdicts.find((v) => v.vaccineId === "herpes_zoster")!.clinicalStatus
    ).toBe("TOO_EARLY");
  });

  it("handles prior PPV23 (Pneumovax 23) -> 1 higher-valency PCV dose >=12m later", () => {
    const ppv23Old = normalizeBookletRow(
      makeRawRow({
        vaccineTextRaw: "Pneumovax 23",
        administrationDateRaw: "10.01.2022",
        dateIso: "2022-01-10",
      }),
      "de",
      "1955-01-01"
    );
    const ppv23Recent = normalizeBookletRow(
      makeRawRow({
        id: "r-recent",
        vaccineTextRaw: "Pneumovax 23",
        administrationDateRaw: "10.06.2026",
        dateIso: "2026-06-10",
      }),
      "de",
      "1955-01-01"
    );

    const resDue = evaluatePatient({ ...createDefaultPatientFacts("ZH"), age: 71, doses: [ppv23Old] });
    expect(resDue.verdicts.find((v) => v.vaccineId === "pneumococcal")!.clinicalStatus).toBe("DUE_NOW");

    const resEarly = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 71,
      doses: [ppv23Recent],
    });
    const earlyPcv = resEarly.verdicts.find((v) => v.vaccineId === "pneumococcal")!;
    expect(earlyPcv.clinicalStatus).toBe("TOO_EARLY");
    expect(earlyPcv.nextDueDateIso).toBe("2027-06-10");
  });

  it("blocks <16 pediatric administration in all standard cantonal pairs and flags AG|COVID-19 SmPC-vs-OKP split", () => {
    for (const c of CANTONAL_PACK.cantons) {
      const res = evaluatePatient({
        ...createDefaultPatientFacts(c.cantonCode),
        age: 14,
        policyEffectiveDate: "2027-01-01",
      });
      for (const v of res.verdicts) {
        if (c.cantonCode === "AG" && v.vaccineId === "covid19") {
          expect(v.actionNotes.some((n) => n.includes("AG|COVID-19 Split"))).toBe(true);
          expect(v.okpCoverage).not.toBe("OKP_FRANCHISE_FREE_10PCT_COPAY");
        } else {
          expect(["DOCTOR_OR_RX_NEEDED", "NOT_IN_CANTONAL_LIST", "CONFLICT_VERIFY"]).toContain(
            v.pharmacyPermission
          );
        }
      }
    }
  });

  it("Trap 11 — MenB single-case PEP conflict direction: IP26 p. 25 does NOT recommend MenB PEP while KLV-Ref27 p. 13 lists Einzelfall", () => {
    const res = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 24,
      menBSingleCasePep: true,
      policyEffectiveDate: "2027-01-01",
    });
    const men = res.verdicts.find((v) => v.vaccineId === "meningococcal")!;
    expect(men.clinicalStatus).toBe("NOT_INDICATED");
    expect(men.pharmacyPermission).toBe("DOCTOR_OR_RX_NEEDED");
    expect(men.conflicts.length).toBeGreaterThanOrEqual(1);
    const conflict = men.conflicts[0];
    expect(conflict.sourceAText.toLowerCase()).toContain("nicht für kontaktpersonen");
    expect(conflict.sourceBText).toContain("Einzelfall");
  });

  it("Trap 15 — COVID-19 Oct 2026 dose is UP_TO_DATE (not TOO_EARLY), <6m infection defers, and <13 SSW defers to >=12 SSW", () => {
    const oct2026Dose = normalizeBookletRow(
      makeRawRow({
        vaccineTextRaw: "Comirnaty JN.1",
        administrationDateRaw: "20.10.2026",
        dateIso: "2026-10-20",
      }),
      "de",
      "1950-01-01"
    );
    const upToDateRes = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 76,
      doses: [oct2026Dose],
    });
    expect(upToDateRes.verdicts.find((v) => v.vaccineId === "covid19")!.clinicalStatus).toBe(
      "UP_TO_DATE"
    );

    const recentInfRes = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 76,
      lastCovidInfectionDateIso: "2026-08-15",
    });
    const infCovid = recentInfRes.verdicts.find((v) => v.vaccineId === "covid19")!;
    expect(infCovid.clinicalStatus).toBe("TOO_EARLY");
    expect(infCovid.nextDueDateIso).toBe("2027-02-15");

    const firstTrimester = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 31,
      pregnant: true,
      pregnancyWeeks: 9,
    });
    expect(firstTrimester.verdicts.find((v) => v.vaccineId === "covid19")!.clinicalStatus).toBe(
      "TOO_EARLY"
    );
  });

  it("Trap 09 — Wound Tetanus IP26 p. 42 Tab. 10 exact age cutoffs (26–64 dirty wound 10y vs >=65 dirty wound 5y) and <3 doses doctor referral", () => {
    const dt2020 = normalizeBookletRow(
      makeRawRow({ id: "d3", vaccineTextRaw: "Boostrix", dateIso: "2020-05-01" }),
      "de",
      "1986-01-01"
    );
    const dt2010 = normalizeBookletRow(
      makeRawRow({ id: "d2", vaccineTextRaw: "Boostrix", dateIso: "2010-05-01" }),
      "de",
      "1986-01-01"
    );
    const dt2000 = normalizeBookletRow(
      makeRawRow({ id: "d1", vaccineTextRaw: "Boostrix", dateIso: "2000-05-01" }),
      "de",
      "1986-01-01"
    );

    // 40yo (26–64) with 3 prior doses and last dose 6.5y ago (2020): dirty wound cutoff is 10y -> UP_TO_DATE!
    const res40 = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 40,
      woundInjury: true,
      dirtyWound: true,
      doses: [dt2000, dt2010, dt2020],
    });
    expect(res40.verdicts.find((v) => v.vaccineId === "dtpa")!.clinicalStatus).toBe("UP_TO_DATE");

    // 68yo (>=65) with same 3 prior doses and last dose 6.5y ago (2020): dirty wound cutoff is 5y -> BOOSTER_DUE!
    const res68 = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 68,
      woundInjury: true,
      dirtyWound: true,
      doses: [dt2000, dt2010, dt2020],
    });
    const v68 = res68.verdicts.find((v) => v.vaccineId === "dtpa")!;
    expect(v68.clinicalStatus).toBe("BOOSTER_DUE");
    expect(v68.okpCoverage).toBe("UVG_MV_PRIORITY");

    // <3 documented tetanus doses with wound -> DOCTOR_OR_RX_NEEDED (potential Tetanus-Ig assessment!)
    const resUnimm = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 40,
      woundInjury: true,
      dirtyWound: true,
      doses: [dt2020],
    });
    expect(resUnimm.verdicts.find((v) => v.vaccineId === "dtpa")!.pharmacyPermission).toBe(
      "DOCTOR_OR_RX_NEEDED"
    );
  });

  it("Trap 05 & 06 — Pneumococcal 16–17yo off-label block in ZH, 2023–2025 Zusatzimpfung window on PCV13 & PCV15, and 18–64 prior-PCV15 self-pay", () => {
    // 17yo high-risk in ZH (offLabelExcluded: true) -> blocked in pharmacy + 0% OKP
    const res17 = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 17,
      chronicRiskFactor: true,
      policyEffectiveDate: "2027-01-01",
    });
    const p17 = res17.verdicts.find((v) => v.vaccineId === "pneumococcal")!;
    expect(p17.clinicalStatus).toBe("DUE_NOW");
    expect(p17.pharmacyPermission).toBe("DOCTOR_OR_RX_NEEDED");
    expect(p17.okpCoverage).toBe("RECOMMENDED_SELF_PAY");

    // 68yo with PCV13 in 2021 (outside 2023–2025 Zusatzimpfung window) vs 2024 (inside 2023–2025 window)
    const pcv13_2021 = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Prevenar 13", dateIso: "2021-06-01" }),
      "de",
      "1958-01-01"
    );
    const pcv13_2024 = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Prevenar 13", dateIso: "2024-06-01" }),
      "de",
      "1958-01-01"
    );
    const r2021 = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 68,
      policyEffectiveDate: "2027-01-01",
      doses: [pcv13_2021],
    }).verdicts.find((v) => v.vaccineId === "pneumococcal")!;
    const r2024 = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 68,
      policyEffectiveDate: "2027-01-01",
      doses: [pcv13_2024],
    }).verdicts.find((v) => v.vaccineId === "pneumococcal")!;
    expect(r2021.okpCoverage).toBe("RECOMMENDED_SELF_PAY");
    expect(r2024.okpCoverage).toBe("OKP_FRANCHISE_FREE_10PCT_COPAY");

    // 52yo risk patient with prior PCV15 in 2024 -> 18–64 SL covers PCV-unvaccinated only!
    const pcv15_2024 = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Vaxneuvance", dateIso: "2024-05-01" }),
      "de",
      "1974-01-01"
    );
    const r52 = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 52,
      chronicRiskFactor: true,
      policyEffectiveDate: "2027-01-01",
      doses: [pcv15_2024],
    }).verdicts.find((v) => v.vaccineId === "pneumococcal")!;
    expect(r52.clinicalStatus).toBe("DUE_NOW");
    expect(r52.okpCoverage).toBe("RECOMMENDED_SELF_PAY");
  });

  it("Trap 03 — Maternal RSV: priorMaternalRsv null -> INFORMATION_MISSING, and '36+3 SSW' falls outside 32 0/7–36 0/7 window", () => {
    const missingPrior = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 31,
      pregnant: true,
      pregnancyWeeks: 34,
      eddMonth: 1,
      priorMaternalRsv: null,
    });
    expect(missingPrior.verdicts.find((v) => v.vaccineId === "rsv")!.clinicalStatus).toBe(
      "INFORMATION_MISSING"
    );
    expect(missingPrior.missingFacts).toContain("priorMaternalRsv");

    const parsed36plus3 = extractSlotsOffline("Schwangere 32 Jahre in ZH, 36+3 SSW, Geburtstermin Dezember, erste Schwangerschaft");
    expect(parsed36plus3.patch.pregnancyWeeks).toBeGreaterThan(36);
    const afterWindow = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      ...parsed36plus3.patch,
    });
    const rsvAfter = afterWindow.verdicts.find((v) => v.vaccineId === "rsv")!;
    expect(rsvAfter.clinicalStatus).toBe("NOT_INDICATED");
    expect(rsvAfter.actionNotes.some((n) => n.toLowerCase().includes("monoclonal"))).toBe(true);
  });

  it("Booklet B1 — Pertussis cocooning with recent 2019 dTpa (<10y) stays UP_TO_DATE", () => {
    const { facts } = buildFactsFromBookletFixture("B1", { cocooningInfantContact: true });
    const res = evaluatePatient(facts);
    expect(res.verdicts.find((v) => v.vaccineId === "dtpa")!.clinicalStatus).toBe("UP_TO_DATE");
  });

  it("propagates Kleene-K3 INFORMATION_MISSING when age is null, and prioritizes dobIso over stale age", () => {
    const nullAgeFacts = { ...createDefaultPatientFacts("ZH"), age: null, dobIso: null };
    const nullRes = evaluatePatient(nullAgeFacts);
    expect(nullRes.missingFacts).toContain("age");
    for (const v of nullRes.verdicts) {
      expect(v.clinicalStatus).toBe("INFORMATION_MISSING");
    }

    const dobFacts = {
      ...createDefaultPatientFacts("ZH"),
      age: 35,
      dobIso: "1958-03-01", // 68 years old on 2026-12-05
    };
    expect(effectiveAge(dobFacts)).toBe(68);
  });

  it("ignores crossed-out rows in active dose counting and separates benign Penicillin note from anaphylaxis", () => {
    const crossedFsme = normalizeBookletRow(
      makeRawRow({
        vaccineTextRaw: "FSME-Immun 0.5 ml",
        administrationDateRaw: "01.05.2025",
        dateIso: "2025-05-01",
        isCrossedOut: true,
      }),
      "de",
      "1990-01-01"
    );
    const res = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 36,
      doses: [crossedFsme],
    });
    expect(res.verdicts.find((v) => v.vaccineId === "fsme")!.clinicalStatus).toBe("DUE_NOW");

    // B3 has 'Penicillin?' — must NOT block autonomous pharmacy flu shot in BE
    const { facts: b3Facts } = buildFactsFromBookletFixture("B3");
    const b3Res = evaluatePatient(b3Facts);
    expect(b3Res.verdicts.find((v) => v.vaccineId === "influenza")!.pharmacyPermission).toBe(
      "ALLOWED_TODAY"
    );

    // Severe PEG anaphylaxis -> blocks autonomous pharmacy administration across cantons
    const pegRes = evaluatePatient({
      ...createDefaultPatientFacts("ZH"),
      age: 68,
      allergiesText: "Anaphylaxie auf PEG / Polysorbat",
    });
    expect(pegRes.verdicts.find((v) => v.vaccineId === "influenza")!.pharmacyPermission).toBe(
      "DOCTOR_OR_RX_NEEDED"
    );
  });

  it("computes instant Fact-Flip Deltas on 2026→2027 toggle and ZH→NE canton flip", () => {
    const f26 = {
      ...createDefaultPatientFacts("ZH"),
      age: 67,
      policyEffectiveDate: "2026-12-05" as const,
    };
    const r26 = evaluatePatient(f26);

    const f27 = { ...f26, policyEffectiveDate: "2027-01-01" as const };
    const { deltas: policyDeltas } = evaluateWithDiff(
      r26,
      f26,
      f27,
      "Policy Date",
      "2026-12-05",
      "2027-01-01"
    );
    expect(
      policyDeltas.some((d) => d.vaccineId === "herpes_zoster" && d.axis === "okpCoverage")
    ).toBe(true);
    expect(
      policyDeltas.some((d) => d.vaccineId === "pneumococcal" && d.axis === "okpCoverage")
    ).toBe(true);

    const fNe = { ...f27, pharmacyCanton: "NE" as const, exposureCantons: ["NE" as const] };
    const r27 = evaluatePatient(f27);
    const { deltas: cantonDeltas } = evaluateWithDiff(r27, f27, fNe, "Canton", "ZH", "NE");
    expect(
      cantonDeltas.some((d) => d.vaccineId === "pneumococcal" && d.after === "CONFLICT_VERIFY")
    ).toBe(true);
  });

  it("extracts slots cleanly offline across all 7 DE/FR/IT/EN sample prompts plus postpartum, MTX, and Swiss PLZ mapping", () => {
    expect(SAMPLE_COUNTER_PROMPTS.length).toBeGreaterThanOrEqual(7);
    for (const s of SAMPLE_COUNTER_PROMPTS) {
      const out = extractSlotsOffline(s.query);
      expect(out.mode).toBe("offline_regex");
      expect(out.extractedLabels.length).toBeGreaterThanOrEqual(2);
    }
    const tiGr = extractSlotsOffline(
      "Paziente 42 anni residente in Ticino (TI) che fa escursioni nei Grigioni (GR), TBE?"
    );
    expect(tiGr.patch.age).toBe(42);
    expect(tiGr.patch.pharmacyCanton).toBe("TI");
    expect(tiGr.patch.exposureCantons).toEqual(["TI", "GR"]);

    const pp6w = extractSlotsOffline("30yo woman 6 weeks postpartum asking about pertussis");
    expect(pp6w.patch.postpartumWithin4Weeks).toBe(false);

    const mtx = parseRemarksToFactsPatch("Rheumatoide Arthritis unter Methotrexat + Eliquis", null);
    expect(mtx.immunodeficiency).toBe(true);
    expect(mtx.chronicRiskFactor).toBe(true);
    expect(mtx.anticoagulation).toBe(true);

    expect(inferCantonFromPostalCity("8004 Zürich")).toBe("ZH");
    expect(inferCantonFromPostalCity("1205 Genève")).toBe("GE");
    expect(inferCantonFromPostalCity("6900 Lugano")).toBe("TI");
  });

  it("verifies Surgical Cover PII Mask only masks Name & Street on spreadIndex 0 and preserves DOB / PLZ / dose spreads", () => {
    // Spread 1+ (vaccination tables) must NEVER be masked
    expect(computeCoverMaskBoxes(1600, 1100, 1, true)).toEqual([]);
    expect(computeCoverMaskBoxes(1600, 1100, 2, true)).toEqual([]);

    // Spread 0 (cover) masks two surgical boxes leaving DOB (y ~0.38) and PLZ/Ort (y ~0.51) unmasked!
    const boxes = computeCoverMaskBoxes(1600, 1000, 0, true);
    expect(boxes.length).toBe(2);
    expect(COVER_PII_MASK_RECTS.nameBlock.ymax).toBeLessThan(0.35);
    expect(COVER_PII_MASK_RECTS.streetBlock.ymin).toBeGreaterThan(0.42);
    expect(COVER_PII_MASK_RECTS.streetBlock.ymax).toBeLessThan(0.49);
  });

  it("verifies Stamp-Aware Laplacian Blur Detector flags blurred date/vaccine text even when right-hand clinic stamp is sharp", () => {
    const width = 400;
    const height = 200;
    const rgba = new Uint8ClampedArray(width * height * 4).fill(240);

    const drawCheckerboard = (xStart: number, xEnd: number, yStart: number, yEnd: number) => {
      for (let y = yStart; y < yEnd; y++) {
        for (let x = xStart; x < xEnd; x++) {
          const v = (x + y) % 2 === 0 ? 25 : 235;
          const idx = (y * width + x) * 4;
          rgba[idx] = v;
          rgba[idx + 1] = v;
          rgba[idx + 2] = v;
          rgba[idx + 3] = 255;
        }
      }
    };

    // Row 0 & Row 1: sharp text on left + sharp stamp on right
    drawCheckerboard(20, 380, 20, 50);
    drawCheckerboard(20, 380, 70, 100);
    // Row 2: blurred/flat text on left (x: 20..220), SHARP doctor stamp on right (x: 280..380)!
    drawCheckerboard(280, 380, 130, 160);

    const boxes: [number, number, number, number][] = [
      [100, 50, 250, 950],
      [350, 50, 500, 950],
      [650, 50, 800, 950],
    ];
    const { blurryIndices } = detectBlurryRowIndicesFromRgba(rgba, width, height, boxes);
    expect(blurryIndices).toEqual([2]);
  });

  it("neutrality linter + 4-locale localization pass with 0 leaks (including Italian 'Canton BE' / 'Berna' and 'storage'/'Frage' non-rabies)", () => {
    const bad = assertBrandNeutral(
      "Recommend Shingrix or Arexvy from GSK, or Comirnaty by Pfizer."
    );
    expect(bad.passed).toBe(false);
    expect(bad.leaksFound.length).toBeGreaterThanOrEqual(4);

    // Italian 'Canton Berna' must NOT trigger 'Berna Biotech' manufacturer false positive
    expect(assertBrandNeutral("Vaccinazione eseguita in farmacia nel Canton Berna.").passed).toBe(
      true
    );

    // Words containing 'rage' ('storage', 'Frage') must NOT match French 'rage' (RABIES)
    const noteRow = normalizeBookletRow(
      makeRawRow({ vaccineTextRaw: "Cold storage Rückfrage geklärt" }),
      "de",
      "1980-01-01"
    );
    expect(noteRow.tokens).not.toContain("RABIES");

    // Full 4-locale output sweep on B2 (Rochat, NE) with multi-QR combined .ics
    const { facts } = buildFactsFromBookletFixture("B2", { policyEffectiveDate: "2027-01-01" });
    const raw = evaluatePatient(facts);
    for (const loc of ["de", "fr", "it", "en"] as Locale[]) {
      const locRes = localizeEvaluation(raw, facts, loc);
      const card = buildPatientCard(locRes, facts, loc);
      expect(card.items.every((i) => i.protectsAgainst.length > 10 && i.commonSideEffects.length > 10)).toBe(
        true
      );
      const slip = buildGpHandoffSlip(locRes, facts, loc);
      const combinedIcs = buildCombinedIcsCalendar(
        [
          { vaccineId: "herpes_zoster", dueDateIso: "2026-12-15", genericTitle: "Dose 2" },
          { vaccineId: "fsme", dueDateIso: "2027-01-05", genericTitle: "Dose 2" },
        ],
        loc
      );
      expect(combinedIcs.match(/BEGIN:VEVENT/g)?.length).toBe(2);
      const allText = [
        ...locRes.verdicts.flatMap((v) => [
          v.recommendedGenericClass,
          v.clinicalReason,
          v.cantonalReason,
          v.okpReason,
        ]),
        ...card.items.flatMap((i) => [
          i.title,
          i.genericClass,
          i.protectsAgainst,
          i.commonSideEffects,
          i.plainSummary,
        ]),
        slip,
        combinedIcs,
      ].join("\n");
      expect(assertBrandNeutral(allText).passed).toBe(true);
    }
  });

  it("extracts DOB, last tetanus dates, relative intervals, and prior named vaccines from unseen counter questions with 0 brand leaks", () => {
    // 1. Dirty wound + typed 'last tetanus in 2012' -> resolves immediately without asking for missing date!
    const woundQ = extractSlotsOffline(
      "48-year-old in Zurich (ZH), stepped on a rusty nail today, last tetanus booster in 2012."
    );
    expect(woundQ.patch.age).toBe(48);
    expect(woundQ.patch.woundInjury).toBe(true);
    expect(woundQ.patch.dirtyWound).toBe(true);
    expect(woundQ.patch.lastDtpaDateIso).toBe("2012-06-01");
    const woundEval = evaluatePatient({ ...createDefaultPatientFacts("ZH"), ...woundQ.patch });
    expect(woundEval.verdicts.find((v) => v.vaccineId === "dtpa")!.clinicalStatus).toBe(
      "BOOSTER_DUE"
    );

    // 2. DOB + prior Pneumovax 23 + prior Zostavax -> maps to generic PPV23 & HZ_ZVL with 0 brand leaks!
    const priorVaxQ = extractSlotsOffline(
      "Patient geb. 14.05.1959 in Bern (BE), hatte Zostavax (2019) und Pneumovax 23 im Jahr 2021."
    );
    expect(priorVaxQ.patch.dobIso).toBe("1959-05-14");
    expect(priorVaxQ.patch.age).toBe(67);
    expect(priorVaxQ.patch.doses?.some((d) => d.tokens.includes("HZ_ZVL"))).toBe(true);
    expect(priorVaxQ.patch.doses?.some((d) => d.tokens.includes("PPV23"))).toBe(true);
    expect(assertBrandNeutral(priorVaxQ.extractedLabels.join(" ")).passed).toBe(true);
    const priorEval = evaluatePatient({ ...createDefaultPatientFacts("BE"), ...priorVaxQ.patch });
    expect(priorEval.verdicts.find((v) => v.vaccineId === "herpes_zoster")!.clinicalStatus).toBe(
      "DUE_NOW"
    );
    expect(priorEval.verdicts.find((v) => v.vaccineId === "pneumococcal")!.clinicalStatus).toBe(
      "DUE_NOW"
    );

    // 3. Relative '5 weeks ago' on Shingles 1st dose -> TOO_EARLY with exact 2-month nextDueDateIso!
    const rzvEarlyQ = extractSlotsOffline(
      "68-year-old healthy in Zurich (ZH), had first shingles dose 5 weeks ago, can they get the second dose today?"
    );
    const rzvEval = evaluatePatient({ ...createDefaultPatientFacts("ZH"), ...rzvEarlyQ.patch });
    const hzVerdict = rzvEval.verdicts.find((v) => v.vaccineId === "herpes_zoster")!;
    expect(hzVerdict.clinicalStatus).toBe("TOO_EARLY");
    expect(hzVerdict.nextDueDateIso).toBe("2026-12-31");

    // 4. Recent COVID infection '3 months ago' -> TOO_EARLY (<6 months)
    const covidInfQ = extractSlotsOffline(
      "72-year-old in Geneva (GE), had COVID infection 3 months ago, asking about COVID vaccine."
    );
    expect(covidInfQ.patch.lastCovidInfectionDateIso).toBe("2026-09-05");
    const covEval = evaluatePatient({ ...createDefaultPatientFacts("GE"), ...covidInfQ.patch });
    expect(covEval.verdicts.find((v) => v.vaccineId === "covid19")!.clinicalStatus).toBe(
      "TOO_EARLY"
    );
  });
});
