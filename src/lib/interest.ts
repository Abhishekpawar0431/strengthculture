/** Lets any CTA preselect the "Interested in" field of the enquiry form. */
export const INTEREST_EVENT = "tsc:interest";

export function selectInterest(value: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<string>(INTEREST_EVENT, { detail: value }));
}
