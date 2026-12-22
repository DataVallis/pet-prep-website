/** Which store a visitor's device uses. iPadOS Safari reports itself as a Mac, so a Mac with a touch screen counts as an iPad. */
export type Store = "ios" | "android";
export type StoreUrls = { ios: string; android: string };

export function storeForDevice(userAgent: string, maxTouchPoints = 0): Store | null {
  if (/Android/i.test(userAgent)) return "android";
  if (/iPhone|iPad|iPod/i.test(userAgent)) return "ios";
  if (/Macintosh/i.test(userAgent) && maxTouchPoints > 1) return "ios";
  return null;
}
