// The phone apps (Capacitor) and the website share this code. NEXT_PUBLIC_NATIVE is set only by the
// static export for Capacitor (next.config.mjs). Plugins load on demand, so the website never downloads them.

export const IS_NATIVE = process.env.NEXT_PUBLIC_NATIVE === "1";

/** Status bar style, then hide the splash screen once the first screen is ready. */
export async function nativeStartup() {
  if (!IS_NATIVE) return;
  try {
    const { StatusBar, Style } = await import("@capacitor/status-bar");
    await StatusBar.setStyle({ style: Style.Light });
  } catch {}
  try {
    const { SplashScreen } = await import("@capacitor/splash-screen");
    await SplashScreen.hide({ fadeOutDuration: 250 });
  } catch {}
}

/** Which app sends a report: shown to the team on Settings → KarunAI. */
export function appLabel(): string {
  if (!IS_NATIVE) return "karunai-web";
  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  return /android/i.test(ua) ? "karunai-android" : "karunai-ios";
}
