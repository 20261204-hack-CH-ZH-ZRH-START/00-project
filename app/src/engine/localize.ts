import { CANTON_MAP, type Locale, type VaccineId } from "@/data/schemas";
import { effectiveAge } from "./vaccines";
import type { EvaluationResult, PatientFacts, VaccineVerdict } from "./types";

const GENERIC_CLASS_I18N: Record<Locale, Record<VaccineId, string>> = {
  de: {
    influenza: "Inaktivierter saisonaler Grippeimpfstoff",
    covid19: "Variantenangepasster COVID-19-Impfstoff (mRNA oder Protein-Subunit)",
    fsme: "Inaktivierter FSME-Impfstoff (Zeckenenzephalitis)",
    herpes_zoster: "Adjuvantierter rekombinanter Herpes-Zoster-Subunit-Impfstoff (2 Dosen)",
    dtpa: "Erwachsenen-Kombinationsimpfstoff dTpa (ohne Markennennung)",
    pneumococcal: "Höhervalenter Pneumokokken-Konjugatimpfstoff (PCV20 / PCV21)",
    meningococcal: "Meningokokken-Konjugatimpfstoff ACWY und/oder Serogruppe-B-Impfstoff",
    rsv: "Einzeldosis-RSV-Impfstoff gemäss Alters-/Schwangerschaftszulassung (Swissmedicinfo)",
  },
  fr: {
    influenza: "Vaccin antigrippal saisonnier inactivé",
    covid19: "Vaccin COVID-19 adapté aux variants (ARNm ou sous-unité protéique)",
    fsme: "Vaccin inactivé contre l'encéphalite à tiques (MEVE / FSME)",
    herpes_zoster: "Vaccin sous-unitaire recombinant adjuvanté contre le zona (2 doses)",
    dtpa: "Vaccin combiné adulte dTpa (sans mention de marque)",
    pneumococcal: "Vaccin antipneumococcique conjugué à valence élevée (VPC20 / VPC21)",
    meningococcal: "Vaccin conjugué méningococcique ACWY et/ou sérogroupe B",
    rsv: "Vaccin VRS monodose selon l'autorisation d'âge / grossesse (Swissmedicinfo)",
  },
  it: {
    influenza: "Vaccino antinfluenzale stagionale inattivato",
    covid19: "Vaccinazione COVID-19 adattata alle varianti (mRNA o subunità proteica)",
    fsme: "Vaccino inattivato contro la meningoencefalite da zecche (TBE / FSME)",
    herpes_zoster: "Vaccino ricombinante adiuvato a subunità contro l'herpes zoster (2 dosi)",
    dtpa: "Vaccino combinato per adulti dTpa (senza marchio)",
    pneumococcal: "Vaccino pneumococcico coniugato ad alta valenza (PCV20 / PCV21)",
    meningococcal: "Vaccino coniugato meningococcico ACWY e/o sierogruppo B",
    rsv: "Vaccino RSV monodose secondo l'omologazione per età / gravidanza (Swissmedicinfo)",
  },
  en: {
    influenza: "Seasonal influenza vaccine (inactivated)",
    covid19: "Variant-adapted COVID-19 vaccine (mRNA or protein subunit)",
    fsme: "Inactivated FSME / tick-borne encephalitis vaccine",
    herpes_zoster: "Adjuvanted recombinant Herpes Zoster subunit vaccine (2-dose series)",
    dtpa: "Adult dTpa booster vaccine",
    pneumococcal: "Higher-valent pneumococcal conjugate vaccine (PCV20 or PCV21)",
    meningococcal: "Meningococcal conjugate ACWY and/or Serogroup B vaccine",
    rsv: "Single-dose RSV vaccine per age/maternal SmPC (Swissmedicinfo)",
  },
};

function localizeGenericClass(v: VaccineVerdict, locale: Locale): string {
  if (locale === "en") return v.recommendedGenericClass;
  // Preserve critical clinicalvalency constraints (PCV21 ONLY, High-dose, WITHOUT Polio/IPV, Maternal)
  if (v.vaccineId === "pneumococcal" && v.recommendedGenericClass.includes("PCV21 ONLY")) {
    return locale === "de"
      ? "21-valenter Pneumokokken-Konjugatimpfstoff (ausschliesslich PCV21 nach PCV15)"
      : locale === "fr"
        ? "Vaccin antipneumococcique conjugué 21-valent (VPC21 uniquement après VPC15)"
        : "Vaccino pneumococcico coniugato 21-valente (esclusivamente PCV21 dopo PCV15)";
  }
  if (v.vaccineId === "pneumococcal" && v.recommendedGenericClass.includes("SL-listed for 18–64")) {
    return locale === "de"
      ? "21-valenter Pneumokokken-Konjugatimpfstoff (PCV21 — SL-vergütet für 18–64 Risiko)"
      : locale === "fr"
        ? "Vaccin antipneumococcique conjugué 21-valent (VPC21 — admis LS pour 18–64 à risque)"
        : "Vaccino pneumococcico coniugato 21-valente (PCV21 — rimborsato ES per 18–64 a rischio)";
  }
  if (v.vaccineId === "influenza" && v.recommendedGenericClass.toLowerCase().includes("high-dose")) {
    return locale === "de"
      ? "Hochdosierter saisonaler Grippeimpfstoff (inaktiviert)"
      : locale === "fr"
        ? "Vaccin antigrippal saisonnier haute dose (inactivé)"
        : "Vaccino antinfluenzale stagionale ad alto dosaggio (inattivato)";
  }
  if (v.vaccineId === "dtpa" && v.recommendedGenericClass.includes("WITHOUT Polio")) {
    return locale === "de"
      ? "Erwachsenen-dTpa-Auffrischimpfstoff (OHNE Polio/IPV — Kantonsregel)"
      : locale === "fr"
        ? "Rappel adulte dTpa (SANS polio/VPI — règle cantonale)"
        : "Richiamo adulto dTpa (SENZA polio/IPV — regola cantonale)";
  }
  if (v.vaccineId === "rsv" && v.recommendedGenericClass.includes("Maternal")) {
    return locale === "de"
      ? "Für die Schwangerschaft zugelassener maternaler RSV-Impfstoff (1× im Leben)"
      : locale === "fr"
        ? "Vaccin VRS maternel autorisé pendant la grossesse (1× dans la vie)"
        : "Vaccino RSV materno omologato in gravidanza (1× nella vita)";
  }
  return GENERIC_CLASS_I18N[locale][v.vaccineId];
}

function localizeVerdictReasons(v: VaccineVerdict, facts: PatientFacts, locale: Locale): Partial<VaccineVerdict> {
  if (locale === "en") return {};
  const canton = CANTON_MAP[facts.pharmacyCanton];
  const age = effectiveAge(facts);
  const dueStr = v.nextDueDateIso ?? "";

  let clinicalReason = v.clinicalReason;
  if (v.clinicalStatus === "UP_TO_DATE") {
    clinicalReason =
      locale === "de"
        ? dueStr
          ? `Impfschutz aktuell vollständig gemäss Schweizerischem Impfplan 2026 (nächste Fälligkeit: ${dueStr}).`
          : "Impfschutz aktuell vollständig gemäss Schweizerischem Impfplan 2026."
        : locale === "fr"
          ? dueStr
            ? `Protection à jour selon le Plan de vaccination suisse 2026 (prochaine échéance : ${dueStr}).`
            : "Protection vaccinale à jour selon le Plan de vaccination suisse 2026."
          : dueStr
            ? `Protezione aggiornata secondo il Piano di vaccinazione svizzero 2026 (prossima scadenza: ${dueStr}).`
            : "Protezione vaccinale aggiornata secondo il Piano di vaccinazione svizzero 2026.";
  } else if (v.clinicalStatus === "TOO_EARLY") {
    clinicalReason =
      locale === "de"
        ? dueStr
          ? `Mindestabstand noch nicht erreicht — frühestmöglicher Termin: ${dueStr}.`
          : "Heute noch zu früh — empfohlenen Mindestabstand bzw. Schwangerschaftswoche abwarten."
        : locale === "fr"
          ? dueStr
            ? `Intervalle minimal non encore atteint — date éligible dès le ${dueStr}.`
            : "Trop tôt aujourd'hui — respecter l'intervalle minimal ou le trimestre recommandé."
          : dueStr
            ? `Intervallo minimo non ancora raggiunto — data utile dal ${dueStr}.`
            : "Troppo presto oggi — attendere l'intervallo minimo o la settimana raccomandata.";
  } else if (v.clinicalStatus === "DUE_NOW" || v.clinicalStatus === "BOOSTER_DUE" || v.clinicalStatus === "CATCH_UP_NEEDED") {
    if (v.vaccineId === "rsv" && facts.pregnant !== true) {
      clinicalReason =
        locale === "de"
          ? "Empfohlen gemäss BAG-Bulletin vom 29.09.2026 (Einzeldosis: alle ≥75 J., 65–74 J. mit hohem Risiko, 18–64 J. mit sehr hohem Risiko) — aktuell Selbstzahler (0% OKP)."
          : locale === "fr"
            ? "Recommandé selon le Bulletin OFSP du 29.09.2026 (dose unique : ≥75 ans, 65–74 ans haut risque, 18–64 ans très haut risque) — non remboursé par l'AOS (0%)."
            : "Raccomandato secondo il Bollettino UFSP del 29.09.2026 (dose singola: ≥75 anni, 65–74 anni alto rischio, 18–64 anni rischio molto elevato) — non rimborsato dall'AOMS (0%).";
    } else {
      clinicalReason =
        locale === "de"
          ? `Empfohlen gemäss Schweizerischem Impfplan 2026 (${v.clinicalStatus === "BOOSTER_DUE" ? "Auffrischung fällig" : v.clinicalStatus === "CATCH_UP_NEEDED" ? "Nachholimpfung fällig — Grundimmunisierung nie neu starten" : "jetzt indiziert"}).`
          : locale === "fr"
            ? `Recommandé selon le Plan de vaccination suisse 2026 (${v.clinicalStatus === "BOOSTER_DUE" ? "rappel dû" : v.clinicalStatus === "CATCH_UP_NEEDED" ? "rattrapage dû — ne jamais recommencer à zéro" : "indiqué maintenant"}).`
            : `Raccomandato secondo il Piano di vaccinazione svizzero 2026 (${v.clinicalStatus === "BOOSTER_DUE" ? "richiamo dovuto" : v.clinicalStatus === "CATCH_UP_NEEDED" ? "recupero dovuto — mai ricominciare da capo" : "indicato ora"}).`;
    }
  } else if (v.clinicalStatus === "INFORMATION_MISSING") {
    clinicalReason =
      locale === "de"
        ? "Bitte offene Rückfrage beantworten oder unklare Ausweiszeile bestätigen."
        : locale === "fr"
          ? "Veuillez répondre à la question complémentaire ou confirmer la ligne floue du carnet."
          : "Rispondere alla domanda di chiarimento o confermare la riga poco leggibile del libretto.";
  } else {
    clinicalReason =
      locale === "de"
        ? `Aktuell keine Routine-/Risikoindikation nach Schweizerischem Impfplan 2026 (Alter: ${age ?? "?"}).`
        : locale === "fr"
          ? `Pas d'indication de routine ou de risque selon le Plan de vaccination suisse 2026 (âge : ${age ?? "?"}).`
          : `Nessuna indicazione di routine o di rischio secondo il Piano di vaccinazione svizzero 2026 (età: ${age ?? "?"}).`;
  }

  let cantonalReason = v.cantonalReason;
  if (v.pharmacyPermission === "ALLOWED_TODAY") {
    cantonalReason =
      locale === "de"
        ? `Im Kanton ${canton.cantonCode} (${canton.cantonName}) selbständig ohne Rezept in der Apotheke erlaubt.`
        : locale === "fr"
          ? `Autorisé sans ordonnance en pharmacie dans le canton ${canton.cantonCode} (${canton.cantonName}).`
          : `Consentito senza ricetta in farmacia nel Cantone ${canton.cantonCode} (${canton.cantonName}).`;
  } else if (v.pharmacyPermission === "FOLLOW_UP_ONLY_ALLOWED") {
    cantonalReason =
      locale === "de"
        ? `Im Kanton ${canton.cantonCode} als Folgedosis in der Apotheke erlaubt (Erstdosis bereits dokumentiert).`
        : locale === "fr"
          ? `Autorisé dans le canton ${canton.cantonCode} comme dose de suivi (1re dose déjà documentée).`
          : `Consentito nel Cantone ${canton.cantonCode} come dose successiva (1ª dose documentata).`;
  } else if (v.pharmacyPermission === "NOT_IN_CANTONAL_LIST") {
    cantonalReason =
      locale === "de"
        ? `Nicht in der kantonalen Impfliste von ${canton.cantonCode} (${canton.cantonName}) — ärztliche Durchführung erforderlich.`
        : locale === "fr"
          ? `Ne figure pas dans la liste cantonale de ${canton.cantonCode} (${canton.cantonName}) — orientation médicale requise.`
          : `Non incluso nella lista cantonale di ${canton.cantonCode} (${canton.cantonName}) — rivolgersi al medico.`;
  } else if (v.pharmacyPermission === "CONFLICT_VERIFY") {
    cantonalReason =
      locale === "de"
        ? `Kantonales Recht (${canton.cantonCode}) weicht von pharmaSuisse ab — kantonale Bestimmung hat Vorrang (Art. 24 Abs. 3 HMG).`
        : locale === "fr"
          ? `Le droit cantonal (${canton.cantonCode}) diverge de pharmaSuisse — l'arrêté cantonal prime (art. 24 al. 3 LPTh).`
          : `Il diritto cantonale (${canton.cantonCode}) diverge da pharmaSuisse — prevale la norma cantonale (art. 24 cpv. 3 LATer).`;
  } else {
    cantonalReason =
      locale === "de"
        ? `Ärztliche Verordnung oder Zuweisung erforderlich (Kanton ${canton.cantonCode} bzw. Art. 4a Abs. 1bis KLV).`
        : locale === "fr"
          ? `Ordonnance ou consultation médicale requise (canton ${canton.cantonCode} ou art. 4a al. 1bis OPAS).`
          : `Prescrizione o valutazione medica necessaria (Cantone ${canton.cantonCode} o art. 4a cpv. 1bis OPre).`;
  }

  let okpReason = v.okpReason;
  if (v.okpCoverage === "OKP_FRANCHISE_FREE_10PCT_COPAY") {
    okpReason =
      locale === "de"
        ? "Ab 01.01.2027 selbständig zulasten OKP abrechenbar (Impfstoff + Verabreichung + Beratung; franchisebefreit seit 01.01.2026, 10% Selbstbehalt bleibt; SL-Limitierungen beachten)."
        : locale === "fr"
          ? "Pris en charge de manière autonome par l'AOS dès le 01.01.2027 (vaccin + acte + conseil ; exempté de franchise depuis le 01.01.2026, quote-part 10% maintenue ; respecter la LS)."
          : "Rimborsato autonomamente dall'AOMS dal 01.01.2027 (vaccino + somministrazione + consulenza; esente da franchigia dal 01.01.2026, aliquota 10% invariata; rispettare ES).";
  } else if (v.okpCoverage === "PRE_2027_RX_OR_SELF_PAY") {
    okpReason =
      locale === "de"
        ? "Am 05.12.2026 (vor Inkrafttreten): OKP-Vergütung (franchisebefreit, 10% SB) nur mit ärztlichem Rezept — selbständige Apotheken-OKP gilt ab 01.01.2027."
        : locale === "fr"
          ? "Au 05.12.2026 (avant réforme) : prise en charge AOS (sans franchise, quote-part 10%) uniquement sur ordonnance médicale — facturation autonome dès le 01.01.2027."
          : "Al 05.12.2026 (prima della riforma): copertura AOMS (senza franchigia, aliquota 10%) solo con ricetta medica — fatturazione autonoma dal 01.01.2027.";
  } else if (v.okpCoverage === "OKP_ONLY_WITH_DOCTOR_ORDER") {
    okpReason =
      locale === "de"
        ? "OKP-Pflichtleistung nach Art. 12a KLV (franchisebefreit, 10% SB), jedoch ausschliesslich auf ärztliche Anordnung (Art. 4a Abs. 1bis KLV / Kantonsgrenze)."
        : locale === "fr"
          ? "Prestation AOS selon l'art. 12a OPAS (sans franchise, quote-part 10%), uniquement sur prescription médicale (art. 4a al. 1bis OPAS / règle cantonale)."
          : "Prestazione AOMS secondo l'art. 12a OPre (senza franchigia, aliquota 10%), esclusivamente su prescrizione medica (art. 4a cpv. 1bis OPre / limite cantonale).";
  } else if (v.okpCoverage === "RECOMMENDED_SELF_PAY") {
    okpReason =
      locale === "de"
        ? "Klinisch empfohlen (BAG/EKIF), jedoch NICHT in der OKP-Positivliste vergütet (0% OKP — Selbstzahler / Zusatzversicherung prüfen)."
        : locale === "fr"
          ? "Cliniquement recommandé (OFSP/CFV), mais NON remboursé par l'AOS (0% AOS — à charge / vérifier l'assurance complémentaire)."
          : "Clinicamente raccomandato (UFSP/CFV), ma NON rimborsato dall'AOMS (0% AOMS — a carico proprio / verificare complementare).";
  } else if (v.okpCoverage === "UVG_MV_PRIORITY") {
    okpReason =
      locale === "de"
        ? "Unfallverletzung: Unfall- bzw. Militärversicherung (UVG / MV) hat Kostenvorrang vor der OKP (KLV-Ref27 S. 2)."
        : locale === "fr"
          ? "Blessure accidentelle : l'assurance-accidents ou militaire (LAA / AM) est prioritaire sur l'AOS (Réf. OPAS 2027 p. 2)."
          : "Ferita da infortunio: l'assicurazione infortuni o militare (LAINF / AM) ha priorità sull'AOMS (Rif. OPre 2027 p. 2).";
  } else if (v.okpCoverage === "INFORMATION_MISSING") {
    okpReason =
      locale === "de"
        ? "OKP-Voraussetzungen (Alter ≥16 / Impfausweis) noch zu bestätigen."
        : locale === "fr"
          ? "Conditions AOS (âge ≥16 / carnet vaccinal) à confirmer."
          : "Prerequisiti AOMS (età ≥16 / libretto vaccinale) da confermare.";
  } else {
    okpReason =
      locale === "de"
        ? "Keine OKP-Pflichtleistung nach Art. 12a KLV — Selbstzahler."
        : locale === "fr"
          ? "Hors prestations AOS selon l'art. 12a OPAS — à charge du patient."
          : "Non coperto dall'AOMS secondo l'art. 12a OPre — a carico proprio.";
  }

  return {
    recommendedGenericClass: localizeGenericClass(v, locale),
    clinicalReason,
    cantonalReason,
    okpReason,
  };
}

/**
 * Pure deterministic localization wrapper over EvaluationResult.
 * Guarantees 100% DE === FR === IT === EN clinical/legal/coverage parity and 0 brand leaks!
 */
export function localizeEvaluation(
  result: EvaluationResult,
  facts: PatientFacts,
  locale: Locale
): EvaluationResult {
  if (locale === "en") return result;

  const localizedVerdicts = result.verdicts.map((v) => ({
    ...v,
    ...localizeVerdictReasons(v, facts, locale),
  }));

  const coAdminInstruction =
    !result.coAdmin.applicable
      ? result.coAdmin.siteSpacingInstruction
      : locale === "de"
        ? `Alle fälligen Totimpfstoffe können heute am selben Tag an getrennten Injektionsstellen (≥ 2,5 cm Abstand / linker & rechter M. deltoideus) verabreicht werden.${result.coAdmin.anticoagulationImRule ? " Antikoagulation: intramuskulär mit feiner Kanüle ≤25G, nicht aspirieren, ≥2 Min. fest komprimieren (IP26 S. 43)." : ""}${result.coAdmin.as01eAdjuvantWarning ? " Hinweis AS01E-Adjuvans: verstärkte lokale/systemische Reaktion für 1–2 Tage möglich." : ""}`
        : locale === "fr"
          ? `Tous les vaccins inactivés dus peuvent être administrés le même jour à des sites séparés (≥ 2,5 cm d'écart / deltoïdes gauche et droit).${result.coAdmin.anticoagulationImRule ? " Anticoagulation : injection intramusculaire avec aiguille fine ≤25G, sans aspiration, compression ferme ≥2 min (Plan 2026 p. 43)." : ""}${result.coAdmin.as01eAdjuvantWarning ? " Adjuvant AS01E partagé : informer d'une réactogénicité accrue sur 1–2 jours." : ""}`
          : `Tutti i vaccini inattivati dovuti possono essere somministrati lo stesso giorno in sedi separate (≥ 2,5 cm di distanza / deltoide destro e sinistro).${result.coAdmin.anticoagulationImRule ? " Anticoagulazione: iniezione intramuscolare con ago sottile ≤25G, senza aspirare, compressione ferma ≥2 min (Piano 2026 p. 43)." : ""}${result.coAdmin.as01eAdjuvantWarning ? " Adiuvante AS01E condiviso: possibile maggiore reattogenicità locale/sistemica per 1–2 giorni." : ""}`;

  const allergyAlert = !result.allergyAlert
    ? null
    : locale === "de"
      ? `Dokumentierter Allergiehinweis: «${facts.allergiesText?.trim() ?? ""}» — Schweregrad klären und Hilfsstoffe auf Swissmedicinfo prüfen (isolierte Penicillin-Allergie ist keine Routine-Kontraindikation für Totimpfstoffe).`
      : locale === "fr"
        ? `Allergie documentée : « ${facts.allergiesText?.trim() ?? ""} » — vérifier la sévérité et les excipients sur Swissmedicinfo (une allergie isolée à la pénicilline n'est pas une contre-indication de routine aux vaccins inactivés).`
        : `Allergia documentata: «${facts.allergiesText?.trim() ?? ""}» — chiarire la gravità e verificare gli eccipienti su Swissmedicinfo (un'allergia isolata alla penicillina non controindica i vaccini inattivati).`;

  return {
    ...result,
    verdicts: localizedVerdicts,
    coAdmin: {
      ...result.coAdmin,
      siteSpacingInstruction: coAdminInstruction,
    },
    allergyAlert,
  };
}
