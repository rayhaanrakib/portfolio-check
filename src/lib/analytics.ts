// Stub analytics seam. Wire in a real provider (Plausible, Vercel Analytics, etc.)
// without changing component call sites.

export function trackEvent(name: string, properties?: Record<string, unknown>) {
  if (process.env.NODE_ENV === "development") {
    console.log("[analytics]", name, properties);
  }
  // TODO: replace with real analytics provider
}

export function trackPageview(path: string) {
  if (process.env.NODE_ENV === "development") {
    console.log("[analytics pageview]", path);
  }
  // TODO: replace with real analytics provider
}
