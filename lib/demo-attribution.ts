const keys = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
];
const storageKey = "avalon.business-inquiry-source.v1";
export function captureSource(
  url: string,
  referrer: string,
  timestamp = new Date().toISOString()
) {
  const page = new URL(url);
  const result: Record<string, string> = {
    landing_page: page.origin + page.pathname,
    session_timestamp: timestamp,
  };
  for (const key of keys) {
    const value = page.searchParams.get(key);
    if (value) result[key] = value.slice(0, 500);
  }
  if (referrer) {
    try {
      const ref = new URL(referrer);
      if (["http:", "https:"].includes(ref.protocol))
        result.referrer = ref.origin + ref.pathname;
    } catch {}
  }
  return result;
}
export function sessionSource() {
  const current = captureSource(window.location.href, document.referrer);
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || "null");
    if (
      saved &&
      typeof saved === "object" &&
      typeof saved.session_timestamp === "string" &&
      Date.now() - Date.parse(saved.session_timestamp) < 86400000
    )
      return saved as Record<string, string>;
    sessionStorage.setItem(storageKey, JSON.stringify(current));
  } catch {}
  return current;
}
