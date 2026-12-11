export type Pay =
  | { kind: "salary"; minLakh: number; maxLakh: number } // per year, in lakh
  | { kind: "stipend"; perMonth: number };

const inr = new Intl.NumberFormat("en-IN");

/** "₹3–5 LPA" for salaries, "₹10,000/month" for stipends. */
export function formatPay(pay: Pay): string {
  if (pay.kind === "stipend") return `₹${inr.format(pay.perMonth)}/month`;
  return pay.minLakh === pay.maxLakh ? `₹${pay.minLakh} LPA` : `₹${pay.minLakh}–${pay.maxLakh} LPA`;
}
