export const EVENTS = ["signup", "sampler_download", "amazon_click"] as const;
export type EventName = typeof EVENTS[number];
export function validClientEvent(value: unknown): value is "sampler_download" | "amazon_click" {
  return value === "sampler_download" || value === "amazon_click";
}
export function recordEvent(event: EventName) {
  // Aggregate counts only: no email, name, URL, cookie, user ID or IP in the record.
  console.info(JSON.stringify({ metric: "littlespark", event }));
}
