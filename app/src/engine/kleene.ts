export type K3Value = "TRUE" | "FALSE" | "UNKNOWN" | "CONFLICT";

export interface K3Expr {
  value: K3Value;
  /** Only facts from UNKNOWN branches that were NOT short-circuited */
  missingFacts: string[];
}

export function k3Lit(value: K3Value, missingFact?: string): K3Expr {
  return {
    value,
    missingFacts: value === "UNKNOWN" && missingFact ? [missingFact] : [],
  };
}

export function k3FromBool(val: boolean | null | undefined, factKey: string): K3Expr {
  if (val === true) return k3Lit("TRUE");
  if (val === false) return k3Lit("FALSE");
  return k3Lit("UNKNOWN", factKey);
}

export function k3Not(a: K3Expr): K3Expr {
  if (a.value === "TRUE") return { value: "FALSE", missingFacts: [] };
  if (a.value === "FALSE") return { value: "TRUE", missingFacts: [] };
  return { value: a.value, missingFacts: [...a.missingFacts] };
}

/**
 * Kleene 3-valued AND with short-circuiting:
 * FALSE AND UNKNOWN => FALSE (drops missingFact from UNKNOWN branch!)
 */
export function k3And(...exprs: K3Expr[]): K3Expr {
  if (exprs.length === 0) return k3Lit("TRUE");
  let hasConflict = false;
  let hasUnknown = false;
  const missing = new Set<string>();

  for (const e of exprs) {
    if (e.value === "FALSE") {
      return { value: "FALSE", missingFacts: [] };
    }
    if (e.value === "CONFLICT") {
      hasConflict = true;
    } else if (e.value === "UNKNOWN") {
      hasUnknown = true;
      for (const f of e.missingFacts) missing.add(f);
    }
  }

  if (hasConflict) return { value: "CONFLICT", missingFacts: Array.from(missing) };
  if (hasUnknown) return { value: "UNKNOWN", missingFacts: Array.from(missing) };
  return { value: "TRUE", missingFacts: [] };
}

/**
 * Kleene 3-valued OR with short-circuiting:
 * TRUE OR UNKNOWN => TRUE (drops missingFact from UNKNOWN branch!)
 */
export function k3Or(...exprs: K3Expr[]): K3Expr {
  if (exprs.length === 0) return k3Lit("FALSE");
  let hasConflict = false;
  let hasUnknown = false;
  const missing = new Set<string>();

  for (const e of exprs) {
    if (e.value === "TRUE") {
      return { value: "TRUE", missingFacts: [] };
    }
    if (e.value === "CONFLICT") {
      hasConflict = true;
    } else if (e.value === "UNKNOWN") {
      hasUnknown = true;
      for (const f of e.missingFacts) missing.add(f);
    }
  }

  if (hasConflict) return { value: "CONFLICT", missingFacts: Array.from(missing) };
  if (hasUnknown) return { value: "UNKNOWN", missingFacts: Array.from(missing) };
  return { value: "FALSE", missingFacts: [] };
}
