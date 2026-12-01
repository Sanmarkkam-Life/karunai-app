// Two builds from one code base:
// - the website (Vercel): a normal Next.js build with the headers below;
// - the phone apps (Capacitor, App Store and Google Play): NATIVE_BUILD=1 makes a static export in out/,
//   bundled inside the app. Headers do not apply there.
const native = process.env.NATIVE_BUILD === "1";

/** @type {import('next').NextConfig} */
const nextConfig = native
  ? {
      reactStrictMode: true,
      output: "export",
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_NATIVE: "1" },
    }
  : {
      reactStrictMode: true,
      async headers() {
        return [
          {
            // The app may be shown inside a page on sanmarkkamlife.org, and nowhere else.
            source: "/:path*",
            headers: [{ key: "Content-Security-Policy", value: "frame-ancestors 'self' https://sanmarkkamlife.org https://*.sanmarkkamlife.org" }],
          },
          { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache" }] },
        ];
      },
    };

export default nextConfig;
