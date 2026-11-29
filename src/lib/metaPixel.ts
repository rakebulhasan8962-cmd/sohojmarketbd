declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}
export type StandardPixelEvent =
  | "ViewContent"
  | "AddToCart"
  | "InitiateCheckout"
  | "Lead"
  | "Purchase";

export function trackPixelEvent(
  eventName: StandardPixelEvent,
  params?: Record<string, unknown>
) {
  if (typeof window === "undefined" || typeof window.fbq !== "function") {
    return;
  }

  if (params) {
    window.fbq("track", eventName, params);
  } else {
    window.fbq("track", eventName);
  }
}