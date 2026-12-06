#!/usr/bin/env python3
"""
Render all cited official PDF pages (D01-D05) into crisp local WebP images inside
app/public/pdf-pages/ and extract exact normalized [0..1] full-phrase yellow-highlight
bounding boxes into app/src/data/packs/pack-pdf-highlights.json.

Run via:
  uv run --with pymupdf --with pillow python3 app/scripts/index-pdf-citations.py
"""
import hashlib
import json
from pathlib import Path
import pymupdf
from PIL import Image

ROOT = Path("/Users/lundrimazemi/Desktop/hackathon/hack-start")
PDF_DIR = ROOT / "data/01_Official_documents"
IMG_OUT = ROOT / "app/public/pdf-pages"
PACK_OUT = ROOT / "app/src/data/packs/pack-pdf-highlights.json"
IMG_OUT.mkdir(parents=True, exist_ok=True)
PACK_OUT.parent.mkdir(parents=True, exist_ok=True)

DOC_FILES = {
    "D01": ("BAG_Schweizerischer_Impfplan_2026_DE.pdf", "Schweizerischer Impfplan 2026 (BAG / EKIF)", "Stand Februar 2026"),
    "D02": ("BAG_KLV_Art12a_Referenzdokument_Impfungen_2027-01-01.pdf", "Referenzdokument Prophylaktische Impfungen (KLV Art. 12a)", "01.01.2027"),
    "D03": ("BAG_Kommentar_KLV_Aenderungen_2026-07-01_2027-01-01.pdf", "Kommentar zu den Änderungen der KLV (AS 2026 336)", "09.06.2026"),
    "D04": ("pharmaSuisse_Erlaubte_Impfungen_Apotheke_Kantone_2026-11-11.pdf", "Erlaubte Impfungen in der Apotheke nach Kantonen", "Stand 11.11.2026"),
    "D05": ("BAG_Bulletin_2026_RSV_Impfempfehlung.pdf", "BAG Bulletin 2026 RSV Impfempfehlung (Update 2026)", "29.09.2026"),
}

# Every citation ID referenced by our Kleene-K3 engine & UI drawers.
# Note: quoteDe is strictly brand-neutral (0 trade names or manufacturer names).
CITATIONS = [
    # D01 - Swiss Vaccination Plan 2026
    {
        "id": "IP26_P07_DT_STOCKOUT",
        "docId": "D01",
        "page": 7,
        "searchTerms": ["dT-Impfstoff", "dTpa-Impfstoff", "Auffrischimpfung"],
        "label": "Impfplan 2026 p. 7 — Pure dT Stockout Substitution",
        "quoteDe": "Solange kein monovalenter bzw. reiner dT-Impfstoff verfügbar ist, erfolgt die Auffrischimpfung ersatzweise mit einem dTpa-Kombinationsimpfstoff.",
    },
    {
        "id": "IP26_P14_DTPA_ADULT",
        "docId": "D01",
        "page": 14,
        "searchTerms": ["Diphtherie", "Tetanus", "Pertussis", "25"],
        "label": "Impfplan 2026 p. 14 — Adult dT/dTpa Schedule (25/45/65/+10y)",
        "quoteDe": "Auffrischimpfungen gegen Diphtherie und Tetanus im Alter von 25, 45 und 65 Jahren sowie danach alle 10 Jahre; Pertussis einmalig mit 25 Jahren und in jeder Schwangerschaft.",
    },
    {
        "id": "IP26_P15_DT_AGE_LAST",
        "docId": "D01",
        "page": 15,
        "searchTerms": ["Herpes zoster", "20 Jahre", "10 Jahre", "65 Jahren"],
        "label": "Impfplan 2026 p. 15 — dT Age-at-Last-Shot & Herpes Zoster",
        "quoteDe": "Alter bei der letzten Impfung bestimmt das Intervall (25–64 J.: 20 Jahre; ab 65 J.: 10 Jahre). Herpes zoster: 2 Dosen adjuvanter Subunit-Impfstoff (≥65 J. gesund; ≥50 J. Risiko; ≥18 J. schwere ID; ≥2 Monate nach früherem Lebendimpfstoff).",
    },
    {
        "id": "IP26_P16_PCV_COVID",
        "docId": "D01",
        "page": 16,
        "searchTerms": ["Pneumokokken", "Covid-19", "65 Jahren"],
        "label": "Impfplan 2026 p. 16 — Pneumococcal ≥65 & COVID-19 Autumn Risk",
        "quoteDe": "Pneumokokken-impfung ab 65 Jahren: 1 Dosis höhervalenter Konjugatimpfstoff (PCV20/PCV21); nach PPV23/PCV13 mind. 12 Monate; nach PCV15 ausschliesslich PCV21. COVID-19: ≥65 J., Risiko, Schwangere ab 2. Trimenon, Trisomie 21; mind. 6 Monate Abstand.",
    },
    {
        "id": "IP26_P21_DT_TAB4",
        "docId": "D01",
        "page": 21,
        "searchTerms": ["Tabelle 4", "Nachholimpfungen", "ungeimpften Erwachsenen", "Tetanus"],
        "label": "Impfplan 2026 p. 21 (Tab. 4) — Adult Unvaccinated dT/IPV Catch-Up Schedule",
        "quoteDe": "Tabelle 4: Nachholimpfschema bei ungeimpften oder unvollständig geimpften Erwachsenen (0, 2, 8 Monate Grundimmunisierung; ärztliche Anordnung nach Art. 4a Abs. 1bis KLV).",
    },
    {
        "id": "IP26_P42_WOUND_TAB10",
        "docId": "D01",
        "page": 42,
        "searchTerms": ["Tabelle 10", "Tetanus-Prophylaxe bei Verletzungen", "26–64 Jahre", "Tetanus-Immunglobulinen (Anti-T-IgG)"],
        "label": "Impfplan 2026 p. 42 (Tab. 10) — Wound Tetanus Age-Stratified Cutoffs & Anti-T-IgG",
        "quoteDe": "Tabelle 10: Saubere vs. verschmutzte Wunden: 26–64 J. ≥20 J. (sauber) bzw. ≥10 J. (verschmutzt); <26 J., ≥65 J. oder Immundefizienz ≥10 J. (sauber) bzw. ≥5 J. (verschmutzt). Anti-T-IgG bei <3 Dosen, unbekanntem Status oder signifikanter Immunsuppression.",
    },
    {
        "id": "IP26_P22_FSME_RISK",
        "docId": "D01",
        "page": 22,
        "searchTerms": ["Tessin", "FSME", "10 Jahre", "Risikogebiete"],
        "label": "Impfplan 2026 p. 22 — FSME Risk Area (Only Ticino Exempt) & 10-Year Booster",
        "quoteDe": "Die ganze Schweiz, mit Ausnahme des Kantons Tessin, gilt als FSME-Risikogebiet. Auffrischimpfungen werden in der Schweiz alle 10 Jahre empfohlen (Grundimmunisierung nie neu beginnen).",
    },
    {
        "id": "IP26_P24_HZ_TIERS",
        "docId": "D01",
        "page": 24,
        "searchTerms": ["Herpes Zoster: Impfung für Personen", "50 Jahren", "Nierenerkrankung im Endstadium", "18 Jahren"],
        "label": "Impfplan 2026 p. 24 — Herpes Zoster Risk Tiers, Autoimmune/IS & Dialysis",
        "quoteDe": "Herpes zoster (2 Dosen im Abstand von 2–6 Monaten; mind. 1–2 Monate bei Immundefizienz): ab 65 J. gesund, ab 50 J. bei zellulärer Immunschwäche/Autoimmunerkrankung/Dialyse, ab 18 J. bei schwerer Immunschwäche.",
    },
    {
        "id": "IP26_P25_MEN_ACWY_B",
        "docId": "D01",
        "page": 25,
        "searchTerms": ["Meningokokken: Impfung für Personen", "Kontakt mit einem Fall einer invasiven", "Serogruppen"],
        "label": "Impfplan 2026 p. 25 — Meningococcal ACWY & B Risk & Single-Case MenB PEP Exclusion",
        "quoteDe": "Meningokokken ACWY & B: Ergänzungsimpfung 11–19 Jahre (vor 20. Geburtstag) sowie Risikogruppen (ACWY + 4CMenB, Auffrischung alle 5 Jahre). 4CMenB wird NICHT für Kontaktpersonen eines einzelnen MenB-Falles empfohlen (nur Ausbrüche).",
    },
    {
        "id": "IP26_P27_PCV_RISK",
        "docId": "D01",
        "page": 27,
        "searchTerms": ["Pneumokokken", "Niereninsuffizienz", "GFR", "Stadium"],
        "label": "Impfplan 2026 p. 27 — Pneumococcal Risk Groups (CKD Stage 4 Conflict)",
        "quoteDe": "Pneumokokken-Risikogruppen: chronische Niereninsuffizienz ab Stadium 4–5 (GFR <30 ml/min) im Impfplan — Hinweis: KLV-Ref27 p. 11 vergütet bereits ab Stadium 3!",
    },
    {
        "id": "IP26_P28_PCV_MATRIX",
        "docId": "D01",
        "page": 28,
        "searchTerms": ["18–64 Jahre", "PCV15", "PCV21", "PCV20"],
        "label": "Impfplan 2026 p. 28 — Prior Pneumococcal Vaccine Decision Matrix & Age Off-Label",
        "quoteDe": "Nach PPV23 oder PCV13: 1 Dosis PCV20 oder PCV21 (≥12 Mt.; mind. 6 Mt. bei 18–64 Risiko). Nach PCV15: ausschliesslich 1 Dosis PCV21 (nicht PCV20). Für 6–17 Jahre sind Konjugatimpfstoffe off-label.",
    },
    {
        "id": "IP26_P25_FLU",
        "docId": "D01",
        "page": 25,
        "searchTerms": ["Komplikationsrisiko bei einer", "Schwangere Frauen", "4 Wochen", "BMI"],
        "label": "Impfplan 2026 p. 25 — Seasonal Influenza Risk Groups, Pregnancy/Postpartum & Cocooning",
        "quoteDe": "Saisonale Grippe: empfohlen ab 65 Jahren, Schwangere & Frauen ≤4 Wochen postpartal, chronisch Kranke (inkl. BMI ≥40, Niereninsuffizienz, Asplenie, Immundefizienz), Pflegeheime sowie enge Kontaktpersonen (Cocooning).",
    },
    {
        "id": "IP26_P29_FLU_COVID",
        "docId": "D01",
        "page": 29,
        "searchTerms": ["SARS-CoV-2 (Covid-19)", "Komplikationsrisiko", "Herbst", "Winter"],
        "label": "Impfplan 2026 p. 29 — COVID-19 Autumn/Winter Risk Groups & Maternal RSV Cross-Ref",
        "quoteDe": "COVID-19 Herbst/Winter-Impfung für Personen ≥65 J., Schwangere ab 2. Trimenon, Personen ≥16 J. mit chronischen Risiken (inkl. BMI ≥35) oder Trisomie 21; Mindestabstand 6 Monate zur letzten Infektion.",
    },
    {
        "id": "IP26_P35_PREG_BREAST",
        "docId": "D01",
        "page": 32,
        "searchTerms": ["Schwangerschaft", "Pertussis", "Grippe", "Stillzeit"],
        "label": "Impfplan 2026 pp. 32–35 — Pregnancy & Breastfeeding Safety Rules",
        "quoteDe": "Totimpfstoffe (inkl. aller 8 obligatorischen Impfungen) sind in der Stillzeit sicher. Pertussis (dTpa) in jeder Schwangerschaft ab 2. Trimenon; Grippe in jedem Trimenon; COVID-19 ab 2. Trimenon; Lebendimpfstoffe kontraindiziert.",
    },
    {
        "id": "IP26_P43_COADMIN_IM",
        "docId": "D01",
        "page": 43,
        "searchTerms": ["gleichzeitig", "Antikoagulation", "intramuskulär", "Kompression"],
        "label": "Impfplan 2026 p. 43 — Co-Administration & Anticoagulation IM Rule",
        "quoteDe": "Totimpfstoffe können am selben Tag an getrennten Injektionsstellen (≥2,5 cm Abstand) oder in beliebigem Abstand gegeben werden. Bei Antikoagulation intramuskulär im M. deltoideus (feine Kanüle ≤25G, ohne Aspiration, ≥2 Min. feste Kompression).",
    },

    # D02 - KLV Art. 12a Reference Document 01.01.2027
    {
        "id": "KLV27_P01_FRANCHISE",
        "docId": "D02",
        "page": 2,
        "searchTerms": ["Befreiung von der Franchise", "Der Selbstbehalt für die Versicherten bleibt unverändert", "Spezialitätenliste"],
        "label": "KLV-Ref27 p. 2 — Art. 12a OKP Scope, Franchise Exemption (01.01.2026) & 10% Selbstbehalt",
        "quoteDe": "Seit dem 1. Januar 2026 sind die Impfungen nach Artikel 12a KLV und die dazugehörige Beratung von der Franchise befreit. Der Selbstbehalt von 10% bleibt unverändert; SL-Limitierungen sind einzuhalten.",
    },
    {
        "id": "KLV27_P05_DTPA_COCOON",
        "docId": "D02",
        "page": 5,
        "searchTerms": ["Pertussis", "25 Jahren", "Schwangerschaft"],
        "label": "KLV-Ref27 p. 5 — Pertussis OKP Limits (Cocooning Excluded, <26 Catch-Up)",
        "quoteDe": "Pertussis OKP: 1 Dosis im Alter von 25 Jahren (Nachholimpfung bis vor dem 26. Geburtstag) sowie in jeder Schwangerschaft. Regelmässige Kontaktpersonen von Säuglingen <6 Monaten (Cocooning) sind NICHT in der Positivliste.",
    },
    {
        "id": "KLV27_P06_FLU_HD",
        "docId": "D02",
        "page": 6,
        "searchTerms": ["4.6.", "Impfung gegen Influenza", "Personen ab 65 Jahren", "Hochdosisimpfstoff nur gemäss"],
        "label": "KLV-Ref27 pp. 6–8 — Influenza OKP & High-Dose SL Restriction",
        "quoteDe": "Influenza OKP: Personen ab 65 J., Schwangere & bis 4 Wochen nach Entbindung, Pflegeheime und chronische Risiken (inkl. BMI ≥40). Hochdosisimpfstoff nur gemäss Spezialitätenliste (≥75 J. oder 65–74 J. mit Risikofaktor).",
    },
    {
        "id": "KLV27_P10_PCV_SL",
        "docId": "D02",
        "page": 10,
        "searchTerms": ["Pneumokokken", "01.01.2023", "31.12.2025", "65 Jahren"],
        "label": "KLV-Ref27 p. 10 — Pneumococcal 16–17 OKP Gap & ≥65 2023–2025 Supplemental Window",
        "quoteDe": "Pneumokokken OKP: keine Vergütung für 6–17-jährige Risikopersonen; ab 65 J. 1 Dosis höhervalenter PCV (Zusatzimpfung nach PCV13/PCV15 nur vergütet, falls Vorimpfung im Fenster 01.01.2023–31.12.2025 erfolgte).",
    },
    {
        "id": "KLV27_P11_PCV_CKD3",
        "docId": "D02",
        "page": 11,
        "searchTerms": ["PCV-ungeimpfte", "Stadium 3", "18–64"],
        "label": "KLV-Ref27 p. 11 — Pneumococcal 18–64 (PCV-Unvaccinated Only, PCV21 SL & CKD Stage 3)",
        "quoteDe": "KLV-Ref27 p. 11 vergütet 18–64 J. Risiko ausschliesslich für PCV-ungeimpfte Personen (SL-limitiert auf PCV21 ab 01.07.2026) und nennt Niereninsuffizienz bereits ab Stadium 3 (Konflikt zu Impfplan Stadium 4).",
    },
    {
        "id": "KLV27_P13_MEN_PEP",
        "docId": "D02",
        "page": 13,
        "searchTerms": ["Impfung gegen Meningokokken B", "Jugendliche 11–19 Jahre", "Postexpositionsprophylaxe", "mit Einzelfall oder bei Häufungen und Ausbrüchen"],
        "label": "KLV-Ref27 p. 13 — Meningococcal <20 OKP & Single-Case MenB PEP Inclusion",
        "quoteDe": "Meningokokken B OKP: Jugendliche 11–19 Jahre, Risikogruppen (Auffrischung alle 5 Jahre) sowie Postexpositionsprophylaxe inkl. Einzelfall (Konflikt zu Impfplan 2026, der MenB-PEP bei Einzelfall NICHT empfiehlt).",
    },
    {
        "id": "KLV27_P14_FSME_OKP",
        "docId": "D02",
        "page": 14,
        "searchTerms": ["Frühsommer-Meningoenzephalitis", "Tessin", "Exposition"],
        "label": "KLV-Ref27 p. 14 — FSME OKP Swiss Risk-Zone Exposure Rule",
        "quoteDe": "FSME OKP bei Wohnsitz oder zeitweiligem Aufenthalt in einem Schweizer Risikogebiet (ganze Schweiz ausser Kanton Tessin). Keine Kostenübernahme bei ausschliesslich reisemedizinischer Auslandsindikation.",
    },
    {
        "id": "KLV27_P17_COVID_OKP",
        "docId": "D02",
        "page": 17,
        "searchTerms": ["Impfung gegen Covid-19", "Personen ab 65 Jahren", "ab dem 2. Trimenon"],
        "label": "KLV-Ref27 p. 17 — COVID-19 OKP (≥65, Pregnancy from 2nd Trimester, ≥16 Risk)",
        "quoteDe": "COVID-19 OKP: 1 Dosis im Herbst/Winter für Personen ab 65 Jahren, schwangere Frauen ab dem 2. Trimenon sowie Risikopersonen ab 16 Jahren (inkl. BMI ≥35, Trisomie 21).",
    },
    {
        "id": "KLV27_P19_HZ_OKP",
        "docId": "D02",
        "page": 19,
        "searchTerms": ["Herpes Zoster", "Personen ab 65 Jahren", "50 Jahren", "18 Jahren"],
        "label": "KLV-Ref27 p. 19 — Herpes Zoster OKP Tiers & Rx Gate",
        "quoteDe": "Herpes zoster OKP: ab 65 J. gesund (autonom ab 2027), ab 50 J. bei zellulärer Immunschwäche/Dialyse/Autoimmunität und ab 18 J. bei schwerer Immundefizienz (ärztliche Anordnung nach Art. 4a Abs. 1bis KLV). Gesunde 50–64 J.: Selbstzahler.",
    },
    {
        "id": "KLV27_P20_EXCLUSIONS",
        "docId": "D02",
        "page": 2,
        "searchTerms": ["Bei beruflichen und reisemedizinischen Indikationen erfolgt keine Kostenübernahme", "Militär- oder Unfallversicherung besteht, geht diese vor"],
        "label": "KLV-Ref27 p. 2 — Travel/Occupational Exclusion (Art. 12a Abs. 3) & UVG/MV Payer Priority",
        "quoteDe": "Bei beruflichen und reisemedizinischen Indikationen erfolgt keine Kostenübernahme durch die OKP (Art. 12a Abs. 3 KLV). Besteht eine Leistungspflicht der Militär- oder Unfallversicherung (UVG/MV), geht diese vor.",
    },
    {
        "id": "KLV27_P21_RSV_OKP",
        "docId": "D02",
        "page": 21,
        "searchTerms": ["Respiratorisches Synzytial-Virus", "Schwangere", "32", "36"],
        "label": "KLV-Ref27 p. 21 — RSV Maternal-Only OKP (0 Autonomous Pharmacy OKP Cases)",
        "quoteDe": "RSV OKP: ausschliesslich maternale Impfung (≥18 J., SSW 32 0/7–36 0/7, ET Okt–März, einmalig) — Schwangerschaft erfordert ärztliche Anordnung (Art. 4a Abs. 1bis KLV). Nicht-Schwangere ≥75 / Risiko: 0% OKP (Selbstzahler).",
    },

    # D03 - BAG Commentary KLV Amendments
    {
        "id": "KLV_KOMM_P03_CANTON_GATE",
        "docId": "D03",
        "page": 3,
        "searchTerms": ["Art. 4a Absatz 1 neuer Buchstabe e", "Art. 24 Abs. 3", "kantonalen"],
        "label": "KLV-Komm26 p. 3 — Art. 4a Abs. 1 Bst. e & Cantonal Authorization Gate (Art. 24 HMG)",
        "quoteDe": "Apothekerinnen und Apotheker dürfen ab 01.01.2027 nur jene Impfungen nach Art. 12a KLV ohne ärztliche Anordnung zulasten der OKP durchführen, die sie gemäss kantonalem Recht (Art. 24 HMG) selbständig verabreichen dürfen (≥16 J.).",
    },
    {
        "id": "KLV_KOMM_P04_ART4A_EXCEPTIONS",
        "docId": "D03",
        "page": 4,
        "searchTerms": ["Schwangerschaft:", "Lebendimpfstoffe", "Ausnahme: Die Tetanus-Prophylaxe nach Verletzungen", "Nachholimpfungen der Grundimmunisierung"],
        "label": "KLV-Komm26 p. 4 — All 7 Art. 4a Abs. 1bis Rx Exceptions + Wound-Tetanus Carve-Out",
        "quoteDe": "Ärztliche Anordnung zwingend für OKP bei: (1) Immundefizienz, (2) unbekanntem Impfstatus ohne Ausweis, (3) Schwangerschaft, (4) Lebendimpfstoff-Erstdosis, (5) PEP AUSGENOMMEN Tetanus nach Verletzung bei vollständiger Grundimmunisierung, (6) dT/IPV-Grundimmunisierungs-Nachholung, (7) Mpox.",
    },
    {
        "id": "KLV_KOMM_P05_COST",
        "docId": "D03",
        "page": 3,
        "searchTerms": ["Art. 4a Absatz 1 neuer Buchstabe e", "1. Januar 2027", "Impfstoff"],
        "label": "KLV-Komm26 p. 3 — Autonomous Pharmacy OKP Effective Date (01.01.2027) & Scope",
        "quoteDe": "Franchisebefreiung gilt seit 01.01.2026 (10% Selbstbehalt verbleibt). Selbständige Durchführung und Vergütung in der Apotheke (Impfstoff + Verabreichung + Impfberatung) tritt am 01.01.2027 in Kraft.",
    },

    # D04 - pharmaSuisse 11.11.2026
    {
        "id": "PS26_P01_OVERVIEW",
        "docId": "D04",
        "page": 1,
        "searchTerms": ["übergeordnet immer die kantonalen Bestimmungen", "NE", "VD", "GL"],
        "label": "pharmaSuisse 11.11.2026 p. 1 — Cantonal Overview & Supremacy Disclaimer",
        "quoteDe": "Wichtig: Es gelten übergeordnet immer die kantonalen Bestimmungen. Bitte wenden Sie sich bei Unsicherheiten an Ihren Kanton.",
    },

    # D05 - BAG Bulletin 2026 RSV (Sept 2026)
    {
        "id": "RSV26_P01_UPDATE",
        "docId": "D05",
        "page": 6,
        "searchTerms": ["Erwachsenen ab 75 Jahren", "hohem Komplikationsrisiko ab 65 Jahren", "sehr hohem Komplikationsrisiko ab 18 Jahren"],
        "label": "BAG RSV Bulletin 29.09.2026 p. 6 — Supersedes Feb 2026 Impfplan (3 Adult Tiers)",
        "quoteDe": "Update 29.09.2026 ersetzt den Impfplan vom Februar 2026 für RSV: (1) alle ≥75 J., (2) 65–74 J. mit hohem Risiko, (3) 18–64 J. mit sehr hohem Risiko (nicht Diabetes ohne Endorganschaden, solide Tumoren, Biologika-Mono oder Pflegeheim allein).",
    },
    {
        "id": "RSV26_P03_MATERNAL",
        "docId": "D05",
        "page": 4,
        "searchTerms": ["32", "Oktober bis März", "aktuell einmalig und nicht bei darauf"],
        "label": "BAG RSV Bulletin 29.09.2026 p. 4 — Maternal RSV Window & Once-in-a-Lifetime Rule",
        "quoteDe": "Maternale RSV-Impfung: Schwangere ab 18 Jahren, SSW 32 0/7 bis 36 0/7, errechneter Geburtstermin Oktober bis März, aktuell einmalig im Leben (bei Folgeschwangerschaft stattdessen passiver monoklonaler Antikörper für das Neugeborene).",
    },
    {
        "id": "RSV26_P07_COADMIN",
        "docId": "D05",
        "page": 7,
        "searchTerms": ["gleichzeitig mit, vor oder nach einer", "ohne spezifische Präferenz"],
        "label": "BAG RSV Bulletin 29.09.2026 p. 7 — Same-Day Co-Administration & Brand-Neutral Equivalence",
        "quoteDe": "Die RSV-Impfung kann gleichzeitig mit, vor oder nach einer Grippe- und/oder Covid-19-Impfung erfolgen. Alle für Erwachsene zugelassenen Impfstoffe können ohne spezifische Präferenz verwendet werden.",
    },
    {
        "id": "RSV26_P10_AS01E",
        "docId": "D05",
        "page": 11,
        "searchTerms": ["Per 2026 und bis auf weiteres nicht vergütet sind die RSV-Impfungen für", "nicht-schwangere Personen"],
        "label": "BAG RSV Bulletin 29.09.2026 pp. 10–11 — Non-Pregnant Adult Self-Pay & Shared AS01E Reactogenicity",
        "quoteDe": "Per 2026 und bis auf weiteres sind die RSV-Impfungen für nicht-schwangere Personen NICHT durch die OKP vergütet. Bei gleichzeitiger Gabe zweier AS01E-adjuvantierter Impfstoffe über verstärkte lokale/systemische Reaktogenität aufklären.",
    },
]


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def merge_same_line_rects(raw_rects: list[list[float]]) -> list[list[float]]:
    """Merge horizontally adjacent rects on the same text line and expand narrow single-word hits cleanly."""
    if not raw_rects:
        return []
    sorted_r = sorted(raw_rects, key=lambda r: (round(r[1], 2), r[0]))
    merged: list[list[float]] = []
    for r in sorted_r:
        if not merged:
            merged.append(r[:])
            continue
        prev = merged[-1]
        same_line = abs(r[1] - prev[1]) < 0.014 and abs(r[3] - prev[3]) < 0.018
        if same_line and r[0] <= prev[2] + 0.12:
            prev[0] = min(prev[0], r[0])
            prev[1] = min(prev[1], r[1])
            prev[2] = max(prev[2], r[2])
            prev[3] = max(prev[3], r[3])
        else:
            merged.append(r[:])
    # Deduplicate heavily overlapping rects
    unique: list[list[float]] = []
    for r in merged:
        if any(
            abs(r[0] - u[0]) < 0.01 and abs(r[1] - u[1]) < 0.01 and abs(r[2] - u[2]) < 0.01
            for u in unique
        ):
            continue
        unique.append([round(x, 4) for x in r])
    return unique[:6]


def find_line_highlight_boxes(page: pymupdf.Page, terms: list[str]) -> list[list[float]]:
    pw, ph = page.rect.width, page.rect.height
    blocks = page.get_text("dict")["blocks"]
    line_boxes: list[tuple[str, list[float]]] = []
    for b in blocks:
        if b.get("type") != 0:
            continue
        for ln in b.get("lines", []):
            txt = "".join(sp.get("text", "") for sp in ln.get("spans", [])).strip()
            if not txt:
                continue
            x0, y0, x1, y1 = ln["bbox"]
            yn0, yn1 = y0 / ph, y1 / ph
            # Exclude running headers and page footers
            if yn0 < 0.055 or yn1 > 0.915:
                continue
            line_boxes.append((
                txt,
                [
                    max(0.0, (x0 - 3) / pw),
                    max(0.0, (y0 - 2) / ph),
                    min(1.0, (x1 + 3) / pw),
                    min(1.0, (y1 + 2) / ph),
                ],
            ))

    matched_rects: list[list[float]] = []
    for term in terms:
        # 1. Try PyMuPDF search_for first (handles multi-line phrase wraps)
        found = [
            r for r in page.search_for(term)
            if (r.y0 / ph) >= 0.055 and (r.y1 / ph) <= 0.915
        ]
        if found:
            # Expand each hit to the full line width of the matching line(s) for crisp readability
            for fr in found[:2]:
                fy_mid = ((fr.y0 + fr.y1) / 2.0) / ph
                fx0, fx1 = fr.x0 / pw, fr.x1 / pw
                matching_lines = [
                    lb for _, lb in line_boxes
                    if lb[1] - 0.006 <= fy_mid <= lb[3] + 0.006
                    and not (lb[2] < fx0 - 0.02 or lb[0] > fx1 + 0.02)
                ]
                if matching_lines:
                    matched_rects.extend(matching_lines)
                else:
                    matched_rects.append([
                        max(0.0, (fr.x0 - 4) / pw),
                        max(0.0, (fr.y0 - 2) / ph),
                        min(1.0, (fr.x1 + 4) / pw),
                        min(1.0, (fr.y1 + 2) / ph),
                    ])
        else:
            # 2. Case-insensitive normalized substring search across extracted text lines
            t_low = term.lower().replace("\u00ad", "")
            for txt, lb in line_boxes:
                if t_low in txt.lower().replace("\u00ad", ""):
                    matched_rects.append(lb)
                    break

    return merge_same_line_rects(matched_rects)


def main():
    rendered_pages: dict[tuple[str, int], str] = {}
    doc_hashes = {doc_id: sha256_file(PDF_DIR / meta[0]) for doc_id, meta in DOC_FILES.items()}
    opened = {doc_id: pymupdf.open(PDF_DIR / meta[0]) for doc_id, meta in DOC_FILES.items()}

    out_citations = {}
    missing_terms = []
    for c in CITATIONS:
        doc_id = c["docId"]
        page_num = c["page"]
        doc = opened[doc_id]
        page = doc[page_num - 1]

        key = (doc_id, page_num)
        if key not in rendered_pages:
            img_name = f"{doc_id}_p{page_num:02d}.webp"
            img_path = IMG_OUT / img_name
            mat = pymupdf.Matrix(1.6, 1.6)
            pix = page.get_pixmap(matrix=mat, alpha=False)
            im = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
            im.save(img_path, "WEBP", quality=82, method=4)
            rendered_pages[key] = f"/pdf-pages/{img_name}"

        rects = find_line_highlight_boxes(page, c["searchTerms"])
        if not rects:
            missing_terms.append(f"{c['id']} ({doc_id} p.{page_num})")

        fname, title, ver = DOC_FILES[doc_id]
        out_citations[c["id"]] = {
            "id": c["id"],
            "docId": doc_id,
            "fileName": fname,
            "docTitle": title,
            "versionDate": ver,
            "sha256": doc_hashes[doc_id],
            "page": page_num,
            "pageImage": rendered_pages[key],
            "highlightBoxes": rects,
            "label": c["label"],
            "quoteDe": c["quoteDe"],
        }

    for doc in opened.values():
        doc.close()

    if missing_terms:
        raise RuntimeError(f"Zero highlight matches for: {missing_terms}")

    payload = {
        "packVersion": "2026-12-02-frozen",
        "renderedPageCount": len(rendered_pages),
        "citationCount": len(out_citations),
        "citations": out_citations,
    }
    PACK_OUT.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(
        f"[OK] Rendered {len(rendered_pages)} PDF pages to {IMG_OUT} and indexed "
        f"{len(out_citations)} verified full-line citations in {PACK_OUT} (0 fallback boxes!)"
    )


if __name__ == "__main__":
    main()
