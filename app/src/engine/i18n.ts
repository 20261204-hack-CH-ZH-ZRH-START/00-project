import { CANTON_MAP, SOURCES_PACK, type Locale, type VaccineId } from "@/data/schemas";
import type {
  ClinicalStatus,
  EvaluationResult,
  OkpCoverage,
  PatientFacts,
  PharmacyPermission,
  ProvenanceBadgeType,
  VaccineVerdict,
} from "./types";

export const VACCINE_LABELS: Record<Locale, Record<VaccineId, { name: string; short: string }>> = {
  de: {
    influenza: { name: "Saisonale Grippe (Influenza)", short: "Grippe" },
    covid19: { name: "COVID-19", short: "COVID-19" },
    fsme: { name: "FSME (Zeckenenzephalitis)", short: "FSME" },
    herpes_zoster: { name: "Herpes Zoster (Gürtelrose)", short: "Herpes Zoster" },
    dtpa: { name: "Diphtherie · Tetanus · Pertussis (dTpa)", short: "dTpa" },
    pneumococcal: { name: "Pneumokokken (PCV)", short: "Pneumokokken" },
    meningococcal: { name: "Meningokokken (ACWY / B)", short: "Meningokokken" },
    rsv: { name: "RSV (Respiratorisches Synzytial-Virus)", short: "RSV" },
  },
  fr: {
    influenza: { name: "Grippe saisonnière (Influenza)", short: "Grippe" },
    covid19: { name: "COVID-19", short: "COVID-19" },
    fsme: { name: "MEVE / FSME (Encéphalite à tiques)", short: "MEVE / FSME" },
    herpes_zoster: { name: "Zona (Herpès zoster)", short: "Zona" },
    dtpa: { name: "Diphtérie · Tétanos · Coqueluche (dTpa)", short: "dTpa" },
    pneumococcal: { name: "Pneumocoques (VPC / PCV)", short: "Pneumocoques" },
    meningococcal: { name: "Méningocoques (ACWY / B)", short: "Méningocoques" },
    rsv: { name: "VRS / RSV (Virus respiratoire syncytial)", short: "VRS / RSV" },
  },
  it: {
    influenza: { name: "Influenza stagionale", short: "Influenza" },
    covid19: { name: "COVID-19", short: "COVID-19" },
    fsme: { name: "TBE / FSME (Meningoencefalite da zecche)", short: "TBE / FSME" },
    herpes_zoster: { name: "Herpes zoster (Fuoco di Sant'Antonio)", short: "Herpes zoster" },
    dtpa: { name: "Difterite · Tetano · Pertosse (dTpa)", short: "dTpa" },
    pneumococcal: { name: "Pneumococchi (PCV)", short: "Pneumococchi" },
    meningococcal: { name: "Meningococchi (ACWY / B)", short: "Meningococchi" },
    rsv: { name: "RSV (Virus respiratorio sinciziale)", short: "RSV" },
  },
  en: {
    influenza: { name: "Seasonal Influenza", short: "Influenza" },
    covid19: { name: "COVID-19", short: "COVID-19" },
    fsme: { name: "TBE / FSME (Tick-Borne Encephalitis)", short: "FSME / TBE" },
    herpes_zoster: { name: "Herpes Zoster (Shingles)", short: "Herpes Zoster" },
    dtpa: { name: "Diphtheria · Tetanus · Pertussis (dTpa)", short: "dTpa" },
    pneumococcal: { name: "Pneumococcal (PCV)", short: "Pneumococcal" },
    meningococcal: { name: "Meningococcal (ACWY / B)", short: "Meningococcal" },
    rsv: { name: "RSV (Respiratory Syncytial Virus)", short: "RSV" },
  },
};

export const CLINICAL_STATUS_LABELS: Record<Locale, Record<ClinicalStatus, string>> = {
  de: {
    DUE_NOW: "Jetzt fällig",
    BOOSTER_DUE: "Auffrischung fällig",
    CATCH_UP_NEEDED: "Nachholimpfung empfohlen",
    TOO_EARLY: "Zu früh (Mindestabstand)",
    UP_TO_DATE: "Aktuell geschützt",
    NOT_INDICATED: "Keine Routine",
    INFORMATION_MISSING: "Angaben fehlen",
  },
  fr: {
    DUE_NOW: "À faire maintenant",
    BOOSTER_DUE: "Rappel dû",
    CATCH_UP_NEEDED: "Rattrapage recommandé",
    TOO_EARLY: "Trop tôt (intervalle min.)",
    UP_TO_DATE: "À jour",
    NOT_INDICATED: "Non routinier",
    INFORMATION_MISSING: "Infos manquantes",
  },
  it: {
    DUE_NOW: "Dovuto ora",
    BOOSTER_DUE: "Richiamo dovuto",
    CATCH_UP_NEEDED: "Recupero raccomandato",
    TOO_EARLY: "Troppo presto (intervallo min.)",
    UP_TO_DATE: "Aggiornato",
    NOT_INDICATED: "Non di routine",
    INFORMATION_MISSING: "Dati mancanti",
  },
  en: {
    DUE_NOW: "Due Now",
    BOOSTER_DUE: "Booster Due",
    CATCH_UP_NEEDED: "Catch-Up Needed",
    TOO_EARLY: "Too Early (Min. Interval)",
    UP_TO_DATE: "Up to Date",
    NOT_INDICATED: "Not Routine",
    INFORMATION_MISSING: "Info Missing",
  },
};

export const PERMISSION_LABELS: Record<Locale, Record<PharmacyPermission, string>> = {
  de: {
    ALLOWED_TODAY: "Apotheke erlaubt",
    FOLLOW_UP_ONLY_ALLOWED: "Nur Folgedosis (Apotheke)",
    DOCTOR_OR_RX_NEEDED: "Arzt / Rezept nötig",
    NOT_IN_CANTONAL_LIST: "Nicht in Kantonsliste",
    CONFLICT_VERIFY: "Konflikt — Kanton gilt",
  },
  fr: {
    ALLOWED_TODAY: "Autorisé en pharmacie",
    FOLLOW_UP_ONLY_ALLOWED: "Rappel uniquement (pharmacie)",
    DOCTOR_OR_RX_NEEDED: "Médecin / ordonnance requis",
    NOT_IN_CANTONAL_LIST: "Hors liste cantonale",
    CONFLICT_VERIFY: "Conflit — droit cantonal prime",
  },
  it: {
    ALLOWED_TODAY: "Consentito in farmacia",
    FOLLOW_UP_ONLY_ALLOWED: "Solo dose successiva",
    DOCTOR_OR_RX_NEEDED: "Medico / ricetta necessari",
    NOT_IN_CANTONAL_LIST: "Non in lista cantonale",
    CONFLICT_VERIFY: "Conflitto — prevale il cantone",
  },
  en: {
    ALLOWED_TODAY: "Allowed in Pharmacy",
    FOLLOW_UP_ONLY_ALLOWED: "Follow-Up Dose Only",
    DOCTOR_OR_RX_NEEDED: "Doctor / Rx Required",
    NOT_IN_CANTONAL_LIST: "Not in Cantonal List",
    CONFLICT_VERIFY: "Conflict — Cantonal Law Prevails",
  },
};

export const OKP_LABELS: Record<Locale, Record<OkpCoverage, string>> = {
  de: {
    OKP_FRANCHISE_FREE_10PCT_COPAY: "OKP franchisebefreit (10% SB)",
    OKP_ONLY_WITH_DOCTOR_ORDER: "OKP nur mit ärztl. Anordnung",
    PRE_2027_RX_OR_SELF_PAY: "Bis 31.12.2026: Rezept o. Selbstzahler",
    RECOMMENDED_SELF_PAY: "Empfohlen · Selbstzahler (0% OKP)",
    SELF_PAY: "Selbstzahler",
    UVG_MV_PRIORITY: "UVG / MV vorrangig (Unfall)",
    INFORMATION_MISSING: "OKP unklar (Angaben fehlen)",
  },
  fr: {
    OKP_FRANCHISE_FREE_10PCT_COPAY: "AOS sans franchise (10% quote-part)",
    OKP_ONLY_WITH_DOCTOR_ORDER: "AOS uniquement sur ordonnance",
    PRE_2027_RX_OR_SELF_PAY: "Avant 01.01.2027 : ord. ou à charge",
    RECOMMENDED_SELF_PAY: "Recommandé · À charge (0% AOS)",
    SELF_PAY: "À charge du patient",
    UVG_MV_PRIORITY: "LAA / AM prioritaire (accident)",
    INFORMATION_MISSING: "AOS à clarifier",
  },
  it: {
    OKP_FRANCHISE_FREE_10PCT_COPAY: "AOMS senza franchigia (10%)",
    OKP_ONLY_WITH_DOCTOR_ORDER: "AOMS solo con prescrizione medica",
    PRE_2027_RX_OR_SELF_PAY: "Fino al 31.12.2026: ricetta o privato",
    RECOMMENDED_SELF_PAY: "Raccomandato · A carico proprio (0% AOMS)",
    SELF_PAY: "A carico proprio",
    UVG_MV_PRIORITY: "LAINF / AM prioritaria (infortunio)",
    INFORMATION_MISSING: "AOMS da chiarire",
  },
  en: {
    OKP_FRANCHISE_FREE_10PCT_COPAY: "OKP Franchise-Free (10% Co-Pay)",
    OKP_ONLY_WITH_DOCTOR_ORDER: "OKP Only with Doctor Order",
    PRE_2027_RX_OR_SELF_PAY: "Pre-2027: Doctor Rx or Self-Pay",
    RECOMMENDED_SELF_PAY: "Recommended · Self-Pay (0% OKP)",
    SELF_PAY: "Self-Pay",
    UVG_MV_PRIORITY: "Accident Insurance (UVG/MV) Priority",
    INFORMATION_MISSING: "OKP Pending Missing Facts",
  },
};

export const PROVENANCE_LABELS: Record<Locale, Record<ProvenanceBadgeType, string>> = {
  de: {
    CANTONAL_CONFIRMED: "Kantonsrecht bestätigt",
    CANTONAL_PREVAILS_OVER_PHARMASUISSE: "Konflikt: Kantonsrecht hat Vorrang",
    FEDERAL_DOC_CONFLICT: "Dokumentkonflikt (Impfplan vs. KLV)",
    PHARMASUISSE_ONLY_OR_OLDER: "Nur pharmaSuisse / ältere Quelle — prüfen",
  },
  fr: {
    CANTONAL_CONFIRMED: "Droit cantonal confirmé",
    CANTONAL_PREVAILS_OVER_PHARMASUISSE: "Conflit : le droit cantonal prime",
    FEDERAL_DOC_CONFLICT: "Conflit fédéral (Plan vs OPAS)",
    PHARMASUISSE_ONLY_OR_OLDER: "pharmaSuisse seul / source ancienne — vérifier",
  },
  it: {
    CANTONAL_CONFIRMED: "Diritto cantonale confermato",
    CANTONAL_PREVAILS_OVER_PHARMASUISSE: "Conflitto: prevale il diritto cantonale",
    FEDERAL_DOC_CONFLICT: "Conflitto federale (Piano vs OPre)",
    PHARMASUISSE_ONLY_OR_OLDER: "Solo pharmaSuisse / fonte datata — verificare",
  },
  en: {
    CANTONAL_CONFIRMED: "Cantonal Law Confirmed",
    CANTONAL_PREVAILS_OVER_PHARMASUISSE: "Conflict: Cantonal Law Prevails",
    FEDERAL_DOC_CONFLICT: "Federal Doc Conflict (Impfplan vs KLV)",
    PHARMASUISSE_ONLY_OR_OLDER: "pharmaSuisse Only / Older Source — Verify",
  },
};

export const MISSING_FACT_PROMPTS: Record<Locale, Record<string, string>> = {
  de: {
    age: "Alter des Patienten (in Jahren)?",
    pregnant: "Besteht eine Schwangerschaft?",
    pregnancyWeeks: "Aktuelle Schwangerschaftswoche (SSW)?",
    eddMonth: "Errechneter Geburtstermin (Monat)?",
    immunodeficiency: "Liegt eine Immunschwäche / Immunsuppression vor?",
    autoimmuneDisease: "Besteht eine Autoimmunerkrankung?",
    chronicRiskFactor: "Liegen chronische Grundkrankheiten vor (Herz, Lunge, Diabetes, Niere)?",
    priorMaternalRsv: "Wurde bereits in einer früheren Schwangerschaft gegen RSV geimpft?",
    hasVaccinationRecord: "Liegt ein Impfausweis / Impfnachweis vor?",
    lastDtpaDate: "Datum der letzten Tetanus-/dTpa-Impfung?",
    pneumoSubtype: "Welcher Pneumokokken-Impfstoff wurde verabreicht (PCV13, PCV15, PCV20 oder PPV23)?",
  },
  fr: {
    age: "Âge du patient (en années) ?",
    pregnant: "Y a-t-il une grossesse en cours ?",
    pregnancyWeeks: "Semaine de grossesse actuelle (SA) ?",
    eddMonth: "Mois prévu d'accouchement ?",
    immunodeficiency: "Existe-t-il une immunodéficience / immunosuppression ?",
    autoimmuneDisease: "Existe-t-il une maladie auto-immune ?",
    chronicRiskFactor: "Maladies chroniques (cœur, poumons, diabète, reins) ?",
    priorMaternalRsv: "Vaccination VRS déjà reçue lors d'une grossesse précédente ?",
    hasVaccinationRecord: "Le carnet de vaccination est-il disponible ?",
    lastDtpaDate: "Date du dernier rappel tétanos / dTpa ?",
    pneumoSubtype: "Quel sous-type pneumococcique a été administré (VPC13, VPC15, VPC20 ou VPP23) ?",
  },
  it: {
    age: "Età del paziente (in anni)?",
    pregnant: "Gravidanza in corso?",
    pregnancyWeeks: "Settimana di gravidanza attuale?",
    eddMonth: "Mese previsto del parto?",
    immunodeficiency: "Immunodeficienza o immunosoppressione?",
    autoimmuneDisease: "Malattia autoimmune presente?",
    chronicRiskFactor: "Malattie croniche (cuore, polmoni, diabete, reni)?",
    priorMaternalRsv: "Vaccinazione RSV già ricevuta in una gravidanza precedente?",
    hasVaccinationRecord: "Libretto delle vaccinazioni disponibile?",
    lastDtpaDate: "Data dell'ultimo richiamo antitetanico / dTpa?",
    pneumoSubtype: "Quale sottotipo pneumococcico è stato somministrato (PCV13, PCV15, PCV20 o PPV23)?",
  },
  en: {
    age: "Patient age (years)?",
    pregnant: "Is the patient currently pregnant?",
    pregnancyWeeks: "Current gestational week (SSW)?",
    eddMonth: "Expected delivery month (EDD)?",
    immunodeficiency: "Any immunodeficiency or immunosuppressive therapy?",
    autoimmuneDisease: "Any autoimmune disease?",
    chronicRiskFactor: "Any chronic risk condition (cardiac, pulmonary, metabolic, renal)?",
    priorMaternalRsv: "Already received maternal RSV vaccine in a prior pregnancy?",
    hasVaccinationRecord: "Is a vaccination record available?",
    lastDtpaDate: "Date of last tetanus / dTpa vaccination?",
    pneumoSubtype: "Which pneumococcal vaccine subtype was received (PCV13, PCV15, PCV20, or PPV23)?",
  },
};

export const UI_STRINGS: Record<
  Locale,
  {
    appTitle: string;
    appSubtitle: string;
    pharmacyCanton: string;
    exposureCantons: string;
    policyDateLabel: string;
    todayPolicy: string;
    reformPolicy: string;
    trustPill: string;
    runAudit: string;
    shredPatient: string;
    tabCounter: string;
    tabBooklet: string;
    questionPlaceholder: string;
    parseQuestionBtn: string;
    patientCardBtn: string;
    cantonGridBtn: string;
    gpSlipBtn: string;
    healthyAdultBtn: string;
    showCalculation: string;
    hideCalculation: string;
    conflictBannerTitle: string;
    sourceProofBtn: string;
    coAdminTitle: string;
    bonusHistoryTitle: string;
    sampleQuestionsLabel: string;
    bookletSelectLabel: string;
    uploadOwnLabel: string;
    verifyRowBanner: string;
    confirmRowBtn: string;
    confirmedLabel: string;
    missingFactsTitle: string;
    evalSpeedLabel: string;
  }
> = {
  de: {
    appTitle: "Trusted Vaccine Navigator",
    appSubtitle: "Schweizer Apotheken-Impfentscheidungshilfe · BAG / EKIF 2026 & KLV 2027",
    pharmacyCanton: "Apotheken-Kanton",
    exposureCantons: "FSME-Aufenthalt",
    policyDateLabel: "KLV-Regelstand",
    todayPolicy: "05.12.2026 (Heute)",
    reformPolicy: "01.01.2027 (OKP-Reform)",
    trustPill: "0 B gespeichert · 0 Marken · Offline-fähig",
    runAudit: "Live-Audit",
    shredPatient: "Nächster Patient (RAM löschen)",
    tabCounter: "1 · Frage & Profil",
    tabBooklet: "1 · Impfausweis scannen (B1–B5)",
    questionPlaceholder:
      "Kundenfrage eingeben, z.B. «55-jährig gesund in Zürich: Grippe und Gürtelrose heute möglich und was zahlt die Krankenkasse?»",
    parseQuestionBtn: "Antwort berechnen",
    patientCardBtn: "Kunden-Infoblatt & QR",
    cantonGridBtn: "26-Kantone-Karte",
    gpSlipBtn: "Arzt-Notiz",
    healthyAdultBtn: "Gesunder Erwachsener",
    showCalculation: "Regel-Details",
    hideCalculation: "Ausblenden",
    conflictBannerTitle: "Rechts-/Dokumentkonflikt erkannt",
    sourceProofBtn: "Offizielles PDF",
    coAdminTitle: "Gleichzeitige Verabreichung heute möglich",
    bonusHistoryTitle: "Weitere erkannte Impfungen im Ausweis",
    sampleQuestionsLabel: "Beispiel-Fälle:",
    bookletSelectLabel: "Offizielle Test-Impfausweise (B1–B5):",
    uploadOwnLabel: "Eigenen Ausweis hochladen (Live Vision)",
    verifyRowBanner: "Zeilen warten auf Apotheker-Bestätigung (unscharf / unklar)",
    confirmRowBtn: "Zeile bestätigen",
    confirmedLabel: "Bestätigt",
    missingFactsTitle: "Kurze Rückfrage nötig",
    evalSpeedLabel: "Deterministische Auswertung",
  },
  fr: {
    appTitle: "Trusted Vaccine Navigator",
    appSubtitle: "Aide à la décision vaccinale en pharmacie suisse · OFSP / CFV 2026 & OPAS 2027",
    pharmacyCanton: "Canton pharmacie",
    exposureCantons: "Séjour MEVE",
    policyDateLabel: "Régime OPAS",
    todayPolicy: "05.12.2026 (Aujourd'hui)",
    reformPolicy: "01.01.2027 (Réforme AOS)",
    trustPill: "0 o stocké · 0 marque · Hors ligne",
    runAudit: "Audit en direct",
    shredPatient: "Patient suivant (effacer RAM)",
    tabCounter: "1 · Question & Profil",
    tabBooklet: "1 · Scanner un carnet (B1–B5)",
    questionPlaceholder:
      "Question du client, p. ex. « 55 ans en bonne santé à Zurich : grippe et zona aujourd'hui et que paie l'assurance ? »",
    parseQuestionBtn: "Calculer la réponse",
    patientCardBtn: "Fiche client & QR",
    cantonGridBtn: "Grille 26 cantons",
    gpSlipBtn: "Note médecin",
    healthyAdultBtn: "Adulte en bonne santé",
    showCalculation: "Détails règle",
    hideCalculation: "Masquer",
    conflictBannerTitle: "Conflit réglementaire / documentaire détecté",
    sourceProofBtn: "Preuve PDF",
    coAdminTitle: "Administration simultanée possible aujourd'hui",
    bonusHistoryTitle: "Autres vaccinations détectées dans le carnet",
    sampleQuestionsLabel: "Exemples de cas :",
    bookletSelectLabel: "Carnets de test officiels (B1–B5) :",
    uploadOwnLabel: "Importer un carnet (Vision en direct)",
    verifyRowBanner: "lignes en attente de validation pharmacien (flou / ambigu)",
    confirmRowBtn: "Confirmer la ligne",
    confirmedLabel: "Confirmé",
    missingFactsTitle: "Question rapide à clarifier",
    evalSpeedLabel: "Évaluation déterministe",
  },
  it: {
    appTitle: "Trusted Vaccine Navigator",
    appSubtitle: "Supporto vaccinale per farmacie svizzere · UFSP / CFV 2026 & OPre 2027",
    pharmacyCanton: "Cantone farmacia",
    exposureCantons: "Esposizione TBE",
    policyDateLabel: "Regime OPre",
    todayPolicy: "05.12.2026 (Oggi)",
    reformPolicy: "01.01.2027 (Riforma AOMS)",
    trustPill: "0 B salvati · 0 marchi · Offline",
    runAudit: "Audit dal vivo",
    shredPatient: "Paziente successivo (pulisci RAM)",
    tabCounter: "1 · Domanda & Profilo",
    tabBooklet: "1 · Scansiona libretto (B1–B5)",
    questionPlaceholder:
      "Domanda del cliente, es. «55 anni sano a Zurigo: influenza e fuoco di Sant'Antonio oggi e cosa paga la cassa malati?»",
    parseQuestionBtn: "Calcola risposta",
    patientCardBtn: "Scheda cliente & QR",
    cantonGridBtn: "Confronto 26 cantoni",
    gpSlipBtn: "Nota medico",
    healthyAdultBtn: "Adulto sano",
    showCalculation: "Dettagli regola",
    hideCalculation: "Nascondi",
    conflictBannerTitle: "Conflitto normativo / documentale rilevato",
    sourceProofBtn: "Prova PDF",
    coAdminTitle: "Co-somministrazione possibile oggi",
    bonusHistoryTitle: "Altre vaccinazioni rilevate nel libretto",
    sampleQuestionsLabel: "Casi d'esempio:",
    bookletSelectLabel: "Libretti di test ufficiali (B1–B5):",
    uploadOwnLabel: "Carica libretto (Vision live)",
    verifyRowBanner: "righe in attesa di conferma farmacista (sfocate / ambigue)",
    confirmRowBtn: "Conferma riga",
    confirmedLabel: "Confermato",
    missingFactsTitle: "Breve domanda di chiarimento",
    evalSpeedLabel: "Valutazione deterministica",
  },
  en: {
    appTitle: "Trusted Vaccine Navigator",
    appSubtitle: "Swiss Pharmacy Vaccination Assistant · Official BAG 2026 & 2027 Insurance Rules",
    pharmacyCanton: "Pharmacy Canton",
    exposureCantons: "Tick-Risk Cantons",
    policyDateLabel: "Insurance Rules",
    todayPolicy: "Today (05.12.2026)",
    reformPolicy: "From 01.01.2027 Reform",
    trustPill: "Zero Stored Data · Brand-Neutral · Works Offline",
    runAudit: "System Check",
    shredPatient: "Reset / Next Customer",
    tabCounter: "1 · Ask Question / Profile",
    tabBooklet: "1 · Scan Booklet (B1–B5)",
    questionPlaceholder:
      "Type what the customer asks, e.g. '55-year-old healthy in Zurich: can I get flu and shingles today, and will insurance pay?'",
    parseQuestionBtn: "Check Eligibility",
    patientCardBtn: "Customer Handout & QR",
    cantonGridBtn: "26-Canton Map",
    gpSlipBtn: "Doctor Referral Note",
    healthyAdultBtn: "Healthy Adult",
    showCalculation: "Rule Details",
    hideCalculation: "Hide Details",
    conflictBannerTitle: "Official Document Conflict",
    sourceProofBtn: "Official PDF",
    coAdminTitle: "Can Be Given Together Today",
    bonusHistoryTitle: "Other Vaccines Found in Booklet",
    sampleQuestionsLabel: "Try Example Cases:",
    bookletSelectLabel: "Official Swiss Test Booklets (B1–B5):",
    uploadOwnLabel: "Upload Booklet Photo / PDF",
    verifyRowBanner: "rows need quick pharmacist check (blurry / unclear)",
    confirmRowBtn: "Confirm Row",
    confirmedLabel: "Confirmed",
    missingFactsTitle: "Quick Follow-Up Question",
    evalSpeedLabel: "Deterministic Evaluation",
  },
};

export const PATIENT_VACCINE_EXPLAINERS: Record<
  Locale,
  Record<VaccineId, { protectsAgainst: string; commonSideEffects: string }>
> = {
  de: {
    influenza: {
      protectsAgainst: "Schützt vor schweren Verläufen und Komplikationen der saisonalen Grippe (Lungenentzündung, Spitaleintritt).",
      commonSideEffects: "Häufig: leichte Schmerzen/Rötung am Oberarm, Müdigkeit oder leichtes Kopf-/Gliedergefühl für 1–2 Tage.",
    },
    covid19: {
      protectsAgainst: "Schützt Risikopersonen vor schweren COVID-19-Verläufen und Hospitalisation.",
      commonSideEffects: "Häufig: Druckschmerz an der Einstichstelle, Müdigkeit, Kopfschmerzen oder leichtes Fieber für 1–2 Tage.",
    },
    fsme: {
      protectsAgainst: "Schützt vor der durch Zecken übertragenen Frühsommer-Meningoenzephalitis (Hirnhaut-/Gehirnentzündung).",
      commonSideEffects: "Häufig: vorübergehende Rötung/Spannung am Arm, gelegentlich leichte Müdigkeit oder Kopfweh.",
    },
    herpes_zoster: {
      protectsAgainst: "Schützt vor Gürtelrose (Herpes Zoster) und langanhaltenden Nervenschmerzen (postherpetische Neuralgie).",
      commonSideEffects: "Häufig: deutlicher Muskelschmerz am Arm, Müdigkeit, Schüttelfrost oder leichtes Fieber für 1–3 Tage.",
    },
    dtpa: {
      protectsAgainst: "Schützt vor Wundstarrkrampf (Tetanus), Diphtherie und Keuchhusten (Pertussis — besonders zum Schutz von Säuglingen).",
      commonSideEffects: "Häufig: lokale Schwellung, Rötung oder Druckgefühl am Oberarm für wenige Tage.",
    },
    pneumococcal: {
      protectsAgainst: "Schützt vor schweren Pneumokokken-Infektionen wie Lungenentzündung, Blutvergiftung und Hirnhautentzündung.",
      commonSideEffects: "Häufig: lokale Empfindlichkeit/Rötung an der Einstichstelle und leichte Müdigkeit für 1–2 Tage.",
    },
    meningococcal: {
      protectsAgainst: "Schützt vor invasiven Meningokokken-Erkrankungen (eitrige Hirnhautentzündung und Sepsis).",
      commonSideEffects: "Häufig: Schmerzen an der Einstichstelle, leichte Kopfschmerzen oder Temperaturerhöhung für 1–2 Tage.",
    },
    rsv: {
      protectsAgainst: "Schützt vor schweren tiefen Atemwegsinfektionen durch das Respiratorische Synzytial-Virus (und Neugeborene via Schwangerschaftsimpfung).",
      commonSideEffects: "Häufig: leichte Schmerzen an der Einstichstelle, Müdigkeit oder Muskelschmerzen für 1–2 Tage.",
    },
  },
  fr: {
    influenza: {
      protectsAgainst: "Protège contre les formes graves et complications de la grippe saisonnière (pneumonie, hospitalisation).",
      commonSideEffects: "Fréquent : légère douleur/rougeur au bras, fatigue ou courbatures légères pendant 1 à 2 jours.",
    },
    covid19: {
      protectsAgainst: "Protège les personnes vulnérables contre les formes sévères de COVID-19 et l'hospitalisation.",
      commonSideEffects: "Fréquent : douleur au point d'injection, fatigue, maux de tête ou légère fièvre pendant 1 à 2 jours.",
    },
    fsme: {
      protectsAgainst: "Protège contre la méningo-encéphalite verno-estivale (MEVE) transmise par les piqûres de tiques.",
      commonSideEffects: "Fréquent : sensibilité locale au bras, parfois légère fatigue ou maux de tête passagers.",
    },
    herpes_zoster: {
      protectsAgainst: "Protège contre le zona et les douleurs nerveuses chroniques (névralgie post-zostérienne).",
      commonSideEffects: "Fréquent : douleur musculaire marquée au bras, fatigue, frissons ou fièvre légère durant 1 à 3 jours.",
    },
    dtpa: {
      protectsAgainst: "Protège contre le tétanos, la diphtérie et la coqueluche (protection essentielle des nourrissons).",
      commonSideEffects: "Fréquent : rougeur, léger gonflement ou sensibilité au bras pendant quelques jours.",
    },
    pneumococcal: {
      protectsAgainst: "Protège contre les infections invasives à pneumocoques (pneumonie sévère, septicémie, méningite).",
      commonSideEffects: "Fréquent : douleur/rougeur locale au point d'injection et fatigue légère pendant 1 à 2 jours.",
    },
    meningococcal: {
      protectsAgainst: "Protège contre les infections invasives à méningocoques (méningite bactérienne et septicémie).",
      commonSideEffects: "Fréquent : douleur au site d'injection, maux de tête ou fièvre modérée pendant 1 à 2 jours.",
    },
    rsv: {
      protectsAgainst: "Protège contre les infections respiratoires basses graves dues au VRS (et le nouveau-né par vaccination maternelle).",
      commonSideEffects: "Fréquent : douleur locale au point d'injection, fatigue ou courbatures légères pendant 1 à 2 jours.",
    },
  },
  it: {
    influenza: {
      protectsAgainst: "Protegge dalle forme gravi e dalle complicanze dell'influenza stagionale (polmonite, ricovero).",
      commonSideEffects: "Comuni: lieve dolore/arrossamento al braccio, stanchezza o dolori muscolari per 1–2 giorni.",
    },
    covid19: {
      protectsAgainst: "Protegge le persone vulnerabili dalle forme gravi di COVID-19 e dal ricovero ospedaliero.",
      commonSideEffects: "Comuni: dolore nel sito di iniezione, stanchezza, mal di testa o febbricola per 1–2 giorni.",
    },
    fsme: {
      protectsAgainst: "Protegge dalla meningoencefalite da zecche (TBE / FSME) trasmessa dal morso di zecca.",
      commonSideEffects: "Comuni: indolenzimento/arrossamento locale al braccio, talvolta lieve stanchezza o cefalea.",
    },
    herpes_zoster: {
      protectsAgainst: "Protegge dal fuoco di Sant'Antonio (herpes zoster) e dalla nevralgia post-erpetica persistente.",
      commonSideEffects: "Comuni: dolore al braccio, stanchezza, brividi o lieve febbre per 1–3 giorni.",
    },
    dtpa: {
      protectsAgainst: "Protegge da tetano, difterite e pertosse (fondamentale per proteggere i neonati).",
      commonSideEffects: "Comuni: lieve gonfiore, arrossamento o tensione al braccio per alcuni giorni.",
    },
    pneumococcal: {
      protectsAgainst: "Protegge dalle infezioni gravi da pneumococco (polmonite, sepsi e meningite).",
      commonSideEffects: "Comuni: sensibilità/arrossamento locale e lieve stanchezza per 1–2 giorni.",
    },
    meningococcal: {
      protectsAgainst: "Protegge dalle malattie invasive da meningococco (meningite batterica e sepsi).",
      commonSideEffects: "Comuni: dolore nel sito di iniezione, cefalea o lieve rialzo febbrile per 1–2 giorni.",
    },
    rsv: {
      protectsAgainst: "Protegge dalle infezioni respiratorie gravi da virus respiratorio sinciziale (e il neonato tramite vaccinazione materna).",
      commonSideEffects: "Comuni: lieve dolore locale, stanchezza o dolori muscolari per 1–2 giorni.",
    },
  },
  en: {
    influenza: {
      protectsAgainst: "Protects against severe seasonal flu illness and complications such as pneumonia and hospitalization.",
      commonSideEffects: "Common: mild arm soreness/redness, fatigue, or mild body aches for 1–2 days.",
    },
    covid19: {
      protectsAgainst: "Protects at-risk adults and pregnant patients against severe COVID-19 and hospitalization.",
      commonSideEffects: "Common: injection-site soreness, tiredness, headache, or low-grade fever for 1–2 days.",
    },
    fsme: {
      protectsAgainst: "Protects against tick-borne encephalitis (brain and meningeal inflammation transmitted by ticks).",
      commonSideEffects: "Common: brief arm soreness/redness, occasionally mild fatigue or headache for 1–2 days.",
    },
    herpes_zoster: {
      protectsAgainst: "Protects against shingles (Herpes Zoster) and long-lasting nerve pain (post-herpetic neuralgia).",
      commonSideEffects: "Common: noticeable arm soreness, fatigue, chills, or low-grade fever lasting 1–3 days.",
    },
    dtpa: {
      protectsAgainst: "Protects against tetanus (lockjaw), diphtheria, and pertussis (whooping cough — vital around newborns).",
      commonSideEffects: "Common: mild swelling, redness, or tenderness at the upper arm for a few days.",
    },
    pneumococcal: {
      protectsAgainst: "Protects against invasive pneumococcal disease including severe pneumonia, bloodstream infection, and meningitis.",
      commonSideEffects: "Common: mild tenderness/redness at the injection site and brief tiredness for 1–2 days.",
    },
    meningococcal: {
      protectsAgainst: "Protects against invasive meningococcal disease (bacterial meningitis and sepsis).",
      commonSideEffects: "Common: injection-site soreness, mild headache, or transient low-grade fever for 1–2 days.",
    },
    rsv: {
      protectsAgainst: "Protects against severe lower respiratory tract RSV disease (and protects newborns via maternal immunization).",
      commonSideEffects: "Common: mild injection-site pain, tiredness, or mild muscle aches for 1–2 days.",
    },
  },
};

export const UI_CHROME: Record<
  Locale,
  {
    triageTodayPharmacy: string;
    triageDoctorOrRx: string;
    triageUpToDateOrEarly: string;
    triageConflictsOrClarify: string;
    layer1Clinical: string;
    layer2Cantonal: string;
    layer3Okp: string;
    followUpChipLabel: string;
    dialysisLabel: string;
    lastDtpaDateLabel: string;
    pdfQuoteHeading: string;
    pdfCloseLabel: string;
    protectsAgainstLabel: string;
    sideEffectsLabel: string;
    downloadCombinedIcs: string;
    downloadSingleIcs: string;
    printSummaryBtn: string;
    addManualDoseBtn: string;
    appendSpreadBtn: string;
    crossedOutToggle: string;
    deleteRowBtn: string;
    liveVisionReady: string;
    offlineFixtureMode: string;
    infovacLabel: string;
    swissmedicInfoLabel: string;
  }
> = {
  de: {
    triageTodayPharmacy: "Heute in Apotheke möglich",
    triageDoctorOrRx: "Arzt / Rezept erforderlich",
    triageUpToDateOrEarly: "Geschützt / noch zu früh",
    triageConflictsOrClarify: "Konflikt / Rückfrage",
    layer1Clinical: "1 · Klinik (BAG/EKIF)",
    layer2Cantonal: "2 · Apothekenrecht",
    layer3Okp: "3 · Vergütung (OKP/KLV)",
    followUpChipLabel: "Folgedosis (Serie begonnen)",
    dialysisLabel: "Dialyse",
    lastDtpaDateLabel: "Letzte dTpa/Tetanus",
    pdfQuoteHeading: "Hervorgehobene Originalpassage",
    pdfCloseLabel: "Schliessen",
    protectsAgainstLabel: "Wovor schützt diese Impfung?",
    sideEffectsLabel: "Häufige, milde Impfreaktionen",
    downloadCombinedIcs: "Alle Termine als .ics laden",
    downloadSingleIcs: ".ics Termin laden",
    printSummaryBtn: "A4 drucken / PDF",
    addManualDoseBtn: "+ Impfung manuell ergänzen",
    appendSpreadBtn: "+ Weitere Doppelseite anhängen",
    crossedOutToggle: "Gestrichen",
    deleteRowBtn: "Entfernen",
    liveVisionReady: "Live-Vision aktiv",
    offlineFixtureMode: "Offline-Modus (B1–B5 lokal)",
    infovacLabel: "Infovac Patienteninfo",
    swissmedicInfoLabel: "Swissmedicinfo Fachinfo",
  },
  fr: {
    triageTodayPharmacy: "Possible aujourd'hui en pharmacie",
    triageDoctorOrRx: "Médecin / ordonnance requis",
    triageUpToDateOrEarly: "À jour / trop tôt",
    triageConflictsOrClarify: "Conflit / à clarifier",
    layer1Clinical: "1 · Clinique (OFSP/CFV)",
    layer2Cantonal: "2 · Droit cantonal",
    layer3Okp: "3 · Remboursement (AOS)",
    followUpChipLabel: "Dose de suivi (2e+ dose)",
    dialysisLabel: "Dialyse",
    lastDtpaDateLabel: "Dernier dTpa/tétanos",
    pdfQuoteHeading: "Passage officiel surligné",
    pdfCloseLabel: "Fermer",
    protectsAgainstLabel: "Contre quoi protège ce vaccin ?",
    sideEffectsLabel: "Réactions fréquentes et bénignes",
    downloadCombinedIcs: "Télécharger tous les rappels (.ics)",
    downloadSingleIcs: "Télécharger .ics",
    printSummaryBtn: "Imprimer A4 / PDF",
    addManualDoseBtn: "+ Ajouter une dose manuellement",
    appendSpreadBtn: "+ Ajouter une double page",
    crossedOutToggle: "Biffé",
    deleteRowBtn: "Supprimer",
    liveVisionReady: "Vision en direct active",
    offlineFixtureMode: "Mode hors ligne (B1–B5 locaux)",
    infovacLabel: "Info patient Infovac",
    swissmedicInfoLabel: "Information pro Swissmedicinfo",
  },
  it: {
    triageTodayPharmacy: "Oggi in farmacia",
    triageDoctorOrRx: "Medico / ricetta necessari",
    triageUpToDateOrEarly: "Aggiornato / troppo presto",
    triageConflictsOrClarify: "Conflitto / da chiarire",
    layer1Clinical: "1 · Clinica (UFSP/CFV)",
    layer2Cantonal: "2 · Diritto cantonale",
    layer3Okp: "3 · Rimborso (AOMS)",
    followUpChipLabel: "Dose successiva (2a+ dose)",
    dialysisLabel: "Dialisi",
    lastDtpaDateLabel: "Ultimo dTpa/tetano",
    pdfQuoteHeading: "Passaggio originale evidenziato",
    pdfCloseLabel: "Chiudi",
    protectsAgainstLabel: "Da cosa protegge questo vaccino?",
    sideEffectsLabel: "Reazioni comuni e lievi",
    downloadCombinedIcs: "Scarica tutti i promemoria (.ics)",
    downloadSingleIcs: "Scarica .ics",
    printSummaryBtn: "Stampa A4 / PDF",
    addManualDoseBtn: "+ Aggiungi dose manuale",
    appendSpreadBtn: "+ Aggiungi doppia pagina",
    crossedOutToggle: "Sbarrato",
    deleteRowBtn: "Rimuovi",
    liveVisionReady: "Vision live attiva",
    offlineFixtureMode: "Modalità offline (B1–B5 locali)",
    infovacLabel: "Info pazienti Infovac",
    swissmedicInfoLabel: "Scheda Swissmedicinfo",
  },
  en: {
    triageTodayPharmacy: "Give Today in Pharmacy",
    triageDoctorOrRx: "Doctor / Rx Needed",
    triageUpToDateOrEarly: "Up to Date / Too Early",
    triageConflictsOrClarify: "Conflicts / Clarify",
    layer1Clinical: "1 · Clinical (BAG/EKIF)",
    layer2Cantonal: "2 · Pharmacy Law",
    layer3Okp: "3 · Coverage (OKP/KLV)",
    followUpChipLabel: "Follow-Up Dose (Dose 2+)",
    dialysisLabel: "Dialysis",
    lastDtpaDateLabel: "Last dTpa/Tetanus",
    pdfQuoteHeading: "Highlighted Verbatim Source Passage",
    pdfCloseLabel: "Close",
    protectsAgainstLabel: "What this vaccine protects against",
    sideEffectsLabel: "Common mild expected reactions",
    downloadCombinedIcs: "Download Combined .ics",
    downloadSingleIcs: "Download .ics",
    printSummaryBtn: "Print A4 / Save PDF",
    addManualDoseBtn: "+ Add Manual Dose",
    appendSpreadBtn: "+ Append Another Spread",
    crossedOutToggle: "Crossed-out",
    deleteRowBtn: "Remove",
    liveVisionReady: "Live Vision Active",
    offlineFixtureMode: "Offline Mode (Local B1–B5)",
    infovacLabel: "Infovac Patient Info",
    swissmedicInfoLabel: "Swissmedicinfo SmPC",
  },
};

export interface PatientCardItem {
  vaccineId: VaccineId;
  title: string;
  genericClass: string;
  protectsAgainst: string;
  commonSideEffects: string;
  bucket: "today_pharmacy" | "upcoming_date" | "ask_doctor" | "up_to_date";
  costTier: "tier1_okp_franchise_free" | "tier2_recommended_self_pay" | "tier3_doctor_or_elective";
  costLabel: string;
  plainSummary: string;
  nextDueDateIso?: string | null;
  qrReminder?: { dueDateIso: string; genericTitle: string } | null;
}

export interface PatientCardData {
  locale: Locale;
  heading: string;
  intro: string;
  policyNote: string;
  cantonLabel: string;
  items: PatientCardItem[];
  coAdminNote: string | null;
  infovacUrl: string;
  neutralityNotice: string;
}

function getPlainCostTier(
  v: VaccineVerdict,
  locale: Locale
): {
  tier: PatientCardItem["costTier"];
  label: string;
} {
  if (v.okpCoverage === "OKP_FRANCHISE_FREE_10PCT_COPAY") {
    const labels: Record<Locale, string> = {
      de: "Krankenkasse (OKP): ohne Franchise, nur 10 % Selbstbehalt",
      fr: "Assurance de base (AOS) : sans franchise, 10 % de quote-part uniquement",
      it: "Cassa malati (AOMS): senza franchigia, solo 10 % di aliquota",
      en: "Basic Insurance (OKP): franchise-free, 10% co-pay only",
    };
    return { tier: "tier1_okp_franchise_free", label: labels[locale] };
  }
  if (v.okpCoverage === "RECOMMENDED_SELF_PAY") {
    const labels: Record<Locale, string> = {
      de: "Empfohlen, aber derzeit Selbstzahler (keine OKP-Pflichtleistung)",
      fr: "Recommandé, actuellement à votre charge (hors AOS)",
      it: "Raccomandato, attualmente a carico proprio (non coperto da AOMS)",
      en: "Recommended by Swiss guidelines, currently self-pay (not covered by OKP)",
    };
    return { tier: "tier2_recommended_self_pay", label: labels[locale] };
  }
  if (v.okpCoverage === "UVG_MV_PRIORITY") {
    const labels: Record<Locale, string> = {
      de: "Unfallversicherung (UVG) bei Verletzung vorrangig zuständig",
      fr: "Assurance-accidents (LAA) prioritaire en cas de blessure",
      it: "Assicurazione infortuni (LAINF) prioritaria in caso di ferita",
      en: "Accident insurance (UVG) takes priority for wound injury",
    };
    return { tier: "tier3_doctor_or_elective", label: labels[locale] };
  }
  if (v.okpCoverage === "OKP_ONLY_WITH_DOCTOR_ORDER") {
    const labels: Record<Locale, string> = {
      de: "Krankenkasse (OKP) übernimmt die Kosten nur mit ärztlicher Verordnung",
      fr: "Prise en charge AOS uniquement sur prescription médicale",
      it: "Copertura AOMS solo con prescrizione medica",
      en: "Basic insurance (OKP) covers this only with a doctor's prescription/order",
    };
    return { tier: "tier3_doctor_or_elective", label: labels[locale] };
  }
  if (v.okpCoverage === "PRE_2027_RX_OR_SELF_PAY") {
    const labels: Record<Locale, string> = {
      de: "Bis 31.12.2026: Ohne Rezept Selbstzahler (ab 01.01.2027 OKP-Regelung prüfen)",
      fr: "Jusqu'au 31.12.2026 : à charge sans ordonnance (dès le 01.01.2027, règles AOS)",
      it: "Fino al 31.12.2026: a carico proprio senza ricetta (dal 01.01.2027 regole AOMS)",
      en: "Through 31.12.2026: self-pay without Rx (from 01.01.2027 check OKP reform)",
    };
    return { tier: "tier3_doctor_or_elective", label: labels[locale] };
  }
  const fallback: Record<Locale, string> = {
    de: "Selbstzahler / bitte vor Ort klären",
    fr: "À votre charge / à clarifier sur place",
    it: "A carico proprio / da chiarire in farmacia",
    en: "Self-pay / confirm coverage at counter",
  };
  return { tier: "tier3_doctor_or_elective", label: fallback[locale] };
}

/**
 * Builds Part A Easy-Read Patient Card (strictly 0 brand names, 0 PII, Grade-7 clarity)
 */
export function buildPatientCard(
  result: EvaluationResult,
  facts: PatientFacts,
  locale: Locale
): PatientCardData {
  const canton = CANTON_MAP[facts.pharmacyCanton];
  const headings: Record<Locale, { heading: string; intro: string; policy: string; neutrality: string }> = {
    de: {
      heading: "Ihr persönlicher Impf-Überblick",
      intro:
        "Diese Übersicht basiert auf dem Schweizerischen Impfplan (BAG/EKIF 2026) und den Regeln Ihres Kantons. Es werden keine persönlichen Daten gespeichert.",
      policy:
        facts.policyEffectiveDate === "2027-01-01"
          ? "Kostenstand: Ab 01.01.2027 (OKP-Impfreform ohne Franchise für zugelassene Apotheken-Impfungen)."
          : "Kostenstand: 05.12.2026 (Vor der OKP-Reform vom 01.01.2027).",
      neutrality:
        "Produktneutrale Information — nur allgemeine Impfstoffklassen, keine Markennamen.",
    },
    fr: {
      heading: "Votre récapitulatif vaccinal",
      intro:
        "Ce résumé repose sur le Plan de vaccination suisse (OFSP/CFV 2026) et les règles de votre canton. Aucune donnée personnelle n'est enregistrée.",
      policy:
        facts.policyEffectiveDate === "2027-01-01"
          ? "Tarification : dès le 01.01.2027 (réforme AOS sans franchise pour les vaccins éligibles en pharmacie)."
          : "Tarification : 05.12.2026 (avant la réforme AOS du 01.01.2027).",
      neutrality:
        "Information neutre sans marque — uniquement les classes vaccinales génériques.",
    },
    it: {
      heading: "Il Suo riepilogo vaccinale",
      intro:
        "Questo riepilogo si basa sul Piano di vaccinazione svizzero (UFSP/CFV 2026) e sulle regole del Suo cantone. Nessun dato personale viene salvato.",
      policy:
        facts.policyEffectiveDate === "2027-01-01"
          ? "Costi: dal 01.01.2027 (riforma AOMS senza franchigia per i vaccini idonei in farmacia)."
          : "Costi: 05.12.2026 (prima della riforma AOMS del 01.01.2027).",
      neutrality:
        "Informazione neutrale senza marchi — solo classi vaccinali generiche.",
    },
    en: {
      heading: "Your Personal Vaccination Summary",
      intro:
        "This easy-to-read summary follows the Swiss Vaccination Plan (BAG/EKIF 2026) and your canton's rules. No personal data is stored.",
      policy:
        facts.policyEffectiveDate === "2027-01-01"
          ? "Coverage view: Effective 01.01.2027 (OKP franchise-free reform for eligible pharmacy vaccinations)."
          : "Coverage view: 05.12.2026 (prior to the 01.01.2027 OKP reform).",
      neutrality:
        "Brand-neutral guidance — generic vaccine classes only, no product endorsements.",
    },
  };

  const items: PatientCardItem[] = [];
  for (const v of result.verdicts) {
    if (v.clinicalStatus === "NOT_INDICATED") continue;
    const title = VACCINE_LABELS[locale][v.vaccineId].name;
    const { tier, label: costLabel } = getPlainCostTier(v, locale);

    let bucket: PatientCardItem["bucket"] = "up_to_date";
    let plainSummary = "";

    const isActionable =
      v.clinicalStatus === "DUE_NOW" ||
      v.clinicalStatus === "BOOSTER_DUE" ||
      v.clinicalStatus === "CATCH_UP_NEEDED";

    if (v.clinicalStatus === "UP_TO_DATE") {
      bucket = "up_to_date";
      plainSummary =
        locale === "de"
          ? v.nextDueDateIso
            ? `Ihr Schutz ist aktuell. Nächste Auffrischung ab ${formatChDate(v.nextDueDateIso)}.`
            : "Ihr Impfschutz ist aktuell vollständig."
          : locale === "fr"
          ? v.nextDueDateIso
            ? `Votre protection est à jour. Prochain rappel dès le ${formatChDate(v.nextDueDateIso)}.`
            : "Votre protection vaccinale est à jour."
          : locale === "it"
          ? v.nextDueDateIso
            ? `La Sua protezione è aggiornata. Prossimo richiamo dal ${formatChDate(v.nextDueDateIso)}.`
            : "La Sua protezione vaccinale è aggiornata."
          : v.nextDueDateIso
          ? `You are currently protected. Next booster due on ${formatChDate(v.nextDueDateIso)}.`
          : "You are up to date with this vaccination.";
    } else if (v.clinicalStatus === "TOO_EARLY") {
      bucket = "upcoming_date";
      const dueStr = v.nextDueDateIso ? formatChDate(v.nextDueDateIso) : "";
      plainSummary =
        locale === "de"
          ? `Heute noch zu früh — der Mindestabstand ist noch nicht erreicht. Empfohlen ab ${dueStr}.`
          : locale === "fr"
          ? `Encore trop tôt aujourd'hui — l'intervalle minimal n'est pas atteint. Possible dès le ${dueStr}.`
          : locale === "it"
          ? `Oggi è ancora troppo presto — l'intervallo minimo non è trascorso. Consigliato dal ${dueStr}.`
          : `Too early today — the minimum spacing between doses has not passed yet. Earliest date: ${dueStr}.`;
    } else if (
      isActionable &&
      (v.pharmacyPermission === "ALLOWED_TODAY" || v.pharmacyPermission === "FOLLOW_UP_ONLY_ALLOWED")
    ) {
      bucket = "today_pharmacy";
      plainSummary =
        locale === "de"
          ? `Diese Impfung ist empfohlen und kann heute direkt in der Apotheke im Kanton ${canton.cantonCode} durchgeführt werden.`
          : locale === "fr"
          ? `Cette vaccination est recommandée et peut être effectuée aujourd'hui en pharmacie dans le canton ${canton.cantonCode}.`
          : locale === "it"
          ? `Questa vaccinazione è raccomandata e può essere eseguita oggi in farmacia nel Canton ${canton.cantonCode}.`
          : `This vaccination is recommended and can be given today in a pharmacy in Canton ${canton.cantonCode}.`;
    } else {
      bucket = "ask_doctor";
      plainSummary =
        locale === "de"
          ? `Diese Impfung ist sinnvoll, erfordert im Kanton ${canton.cantonCode} oder aufgrund Ihrer Angaben jedoch eine Ärztin / einen Arzt.`
          : locale === "fr"
          ? `Cette vaccination est utile, mais nécessite un médecin dans le canton ${canton.cantonCode} ou selon votre situation.`
          : locale === "it"
          ? `Questa vaccinazione è utile, ma richiede un medico nel Canton ${canton.cantonCode} o in base alla Sua situazione.`
          : `This vaccination is recommended, but requires a doctor visit or prescription under Canton ${canton.cantonCode} rules or your medical profile.`;
    }

    const explainer = PATIENT_VACCINE_EXPLAINERS[locale][v.vaccineId];
    items.push({
      vaccineId: v.vaccineId,
      title,
      genericClass: v.recommendedGenericClass,
      protectsAgainst: explainer.protectsAgainst,
      commonSideEffects: explainer.commonSideEffects,
      bucket,
      costTier: tier,
      costLabel,
      plainSummary,
      nextDueDateIso: v.nextDueDateIso,
      qrReminder: v.eligibleForQrReminder ?? null,
    });
  }

  let coAdminNote: string | null = null;
  if (result.coAdmin.applicable) {
    coAdminNote =
      locale === "de"
        ? "Mehrere nicht-lebende Impfungen können am selben Tag an verschiedenen Injektionsstellen (z. B. linker und rechter Arm) gegeben werden."
        : locale === "fr"
        ? "Plusieurs vaccins non vivants peuvent être administrés le même jour à des sites d'injection différents (ex. bras gauche et droit)."
        : locale === "it"
        ? "Più vaccini non vivi possono essere somministrati lo stesso giorno in sedi di iniezione diverse (es. braccio destro e sinistro)."
        : "Multiple non-live vaccines can safely be given on the same day at separate injection sites (e.g., left and right arm).";
  }

  const infovacLink =
    SOURCES_PACK.externalLinks.find((l) => l.id === "L01")?.url ?? "https://www.infovac.ch";

  return {
    locale,
    heading: headings[locale].heading,
    intro: headings[locale].intro,
    policyNote: headings[locale].policy,
    cantonLabel: `${canton.cantonName} (${canton.cantonCode})`,
    items,
    coAdminNote,
    infovacUrl: infovacLink,
    neutralityNotice: headings[locale].neutrality,
  };
}

/**
 * Zero-PII GP Handoff Slip (NO name, NO DOB, NO address — strictly clinical & legal summary!)
 */
export function buildGpHandoffSlip(
  result: EvaluationResult,
  facts: PatientFacts,
  locale: Locale
): string {
  const canton = CANTON_MAP[facts.pharmacyCanton];
  const referralItems = result.verdicts.filter(
    (v) =>
      (v.clinicalStatus === "DUE_NOW" ||
        v.clinicalStatus === "BOOSTER_DUE" ||
        v.clinicalStatus === "CATCH_UP_NEEDED" ||
        v.clinicalStatus === "TOO_EARLY" ||
        v.clinicalStatus === "INFORMATION_MISSING") &&
      (v.pharmacyPermission === "DOCTOR_OR_RX_NEEDED" ||
        v.pharmacyPermission === "NOT_IN_CANTONAL_LIST" ||
        v.pharmacyPermission === "CONFLICT_VERIFY" ||
        v.conflicts.length > 0)
  );

  const header: Record<Locale, string> = {
    de: "APOTHEKEN-KURZÜBERGABE AN ARZTPRAXIS (OHNE PATIENTENDATEN / 0 PII)",
    fr: "NOTE DE TRANSFERT PHARMACIE → MÉDECIN (SANS DONNÉES PERSONNELLES / 0 PII)",
    it: "NOTA DI PASSAGGIO FARMACIA → MEDICO (SENZA DATI PERSONALI / 0 PII)",
    en: "PHARMACY → GP CLINICAL HANDOFF SLIP (ZERO-PII / NO IDENTIFIERS)",
  };

  const lines: string[] = [
    header[locale],
    `----------------------------------------------------------------`,
    `Evaluation Date: ${formatChDate(facts.referenceDate)} | KLV View: ${formatChDate(facts.policyEffectiveDate)}`,
    `Pharmacy Canton: ${canton.cantonName} (${canton.cantonCode}) | Exposure: ${result.exposureCantons.join(", ")}`,
    `Patient Profile (Anonymous): Age ${facts.age ?? "unknown"} | Pregnant: ${
      facts.pregnant === true
        ? `Yes${facts.pregnancyWeeks ? ` (${facts.pregnancyWeeks} SSW)` : ""}`
        : facts.pregnant === false
        ? "No"
        : "Unknown"
    } | Immunodeficiency: ${
      facts.immunodeficiency === true ? "Yes" : facts.immunodeficiency === false ? "No" : "Unknown"
    } | Chronic Risk: ${
      facts.chronicRiskFactor === true ? "Yes" : facts.chronicRiskFactor === false ? "No" : "Unknown"
    }`,
    ``,
  ];

  if (referralItems.length === 0) {
    lines.push(
      locale === "de"
        ? "Keine zwingende ärztliche Zuweisung aus der aktuellen Auswertung erforderlich."
        : locale === "fr"
        ? "Aucune orientation médicale obligatoire requise selon l'évaluation actuelle."
        : locale === "it"
        ? "Nessun invio medico obbligatorio richiesto dalla valutazione attuale."
        : "No mandatory physician referral triggered by current facts."
    );
  } else {
    lines.push(
      locale === "de"
        ? "EMPFOHLENE ÄRZTLICHE KLÄRUNG / VERORDNUNG:"
        : locale === "fr"
        ? "POINTS À CLARIFIER / PRESCRIRE PAR LE MÉDECIN :"
        : locale === "it"
        ? "PUNTI DA CHIARIRE / PRESCRIVERE DAL MEDICO:"
        : "ITEMS FOR PHYSICIAN ASSESSMENT / PRESCRIPTION:"
    );
    for (const v of referralItems) {
      lines.push(
        `- ${VACCINE_LABELS[locale][v.vaccineId].name} [${v.recommendedGenericClass}]`
      );
      lines.push(`  Clinical: ${CLINICAL_STATUS_LABELS[locale][v.clinicalStatus]} — ${v.clinicalReason}`);
      lines.push(`  Pharmacy Gate (${canton.cantonCode}): ${PERMISSION_LABELS[locale][v.pharmacyPermission]} — ${v.cantonalReason}`);
      lines.push(`  Coverage: ${OKP_LABELS[locale][v.okpCoverage]} — ${v.okpReason}`);
      if (v.conflicts.length > 0) {
        lines.push(`  Conflict Alert: ${v.conflicts.map((c) => c.governingRuleSummary).join(" | ")}`);
      }
      lines.push(`  Sources: ${v.citationIds.join(", ")}`);
    }
  }

  lines.push(
    ``,
    `Sources: Swiss Vaccination Plan 2026 (BAG/EKIF), KLV Art. 12a / Art. 4a Abs. 1bis, Cantonal Matrix (02.12.2026).`,
    `Brand-neutral decision support — generic vaccine classes only.`
  );

  return lines.join("\n");
}

/**
 * Generates an RFC 5545 Zero-PII, Brand-Neutral .ics VEVENT payload for client-side QR Code rendering.
 */
export function buildIcsCalendarEvent(
  vaccineId: VaccineId,
  dueDateIso: string,
  genericTitle: string,
  locale: Locale
): string {
  const cleanDate = dueDateIso.replace(/-/g, "");
  // Next day for all-day DTEND
  const [y, m, d] = dueDateIso.split("-").map((n) => parseInt(n, 10));
  const nextDay = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + 1));
  const endDate = `${nextDay.getUTCFullYear()}${String(nextDay.getUTCMonth() + 1).padStart(
    2,
    "0"
  )}${String(nextDay.getUTCDate()).padStart(2, "0")}`;

  const label = VACCINE_LABELS[locale][vaccineId].short;
  const summary =
    locale === "de"
      ? `Impftermin pruefen: ${label}`
      : locale === "fr"
      ? `Rappel vaccin: ${label}`
      : locale === "it"
      ? `Promemoria vaccino: ${label}`
      : `Vaccination Reminder: ${label}`;

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Trusted Vaccine Navigator//CH//EN",
    "BEGIN:VEVENT",
    `DTSTART;VALUE=DATE:${cleanDate}`,
    `DTEND;VALUE=DATE:${endDate}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${genericTitle} (Swiss Vaccination Plan 2026 - generic reminder, no personal data)`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function buildCombinedIcsCalendar(
  reminders: { vaccineId: VaccineId; dueDateIso: string; genericTitle: string }[],
  locale: Locale
): string {
  const vevents = reminders.map((r) => {
    const cleanDate = r.dueDateIso.replace(/-/g, "");
    const [y, m, d] = r.dueDateIso.split("-").map((n) => parseInt(n, 10));
    const nextDay = new Date(Date.UTC(y, (m || 1) - 1, (d || 1) + 1));
    const endDate = `${nextDay.getUTCFullYear()}${String(nextDay.getUTCMonth() + 1).padStart(
      2,
      "0"
    )}${String(nextDay.getUTCDate()).padStart(2, "0")}`;
    const label = VACCINE_LABELS[locale][r.vaccineId].short;
    const summary =
      locale === "de"
        ? `Impftermin pruefen: ${label}`
        : locale === "fr"
        ? `Rappel vaccin: ${label}`
        : locale === "it"
        ? `Promemoria vaccino: ${label}`
        : `Vaccination Reminder: ${label}`;
    return [
      "BEGIN:VEVENT",
      `UID:tvn-${r.vaccineId}-${cleanDate}@swiss-navigator.local`,
      `DTSTART;VALUE=DATE:${cleanDate}`,
      `DTEND;VALUE=DATE:${endDate}`,
      `SUMMARY:${summary}`,
      `DESCRIPTION:${r.genericTitle} (Swiss Vaccination Plan 2026 - generic reminder, no personal data)`,
      "END:VEVENT",
    ].join("\r\n");
  });

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Trusted Vaccine Navigator//CH//EN",
    ...vevents,
    "END:VCALENDAR",
  ].join("\r\n");
}

export function formatChDate(iso: string | null | undefined): string {
  if (!iso) return "—";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}.${parts[1]}.${parts[0]}`;
}
