import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        headers: [
          ...(process.env.VERCEL_ENV === "production"
            ? []
            : [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" }]),
          { key: "X-Content-Type-Options", value: "nosniff" },
          // The Content Security Policy already forbids framing (frame-ancestors 'none').
          // These two say the same to older browsers and to security scanners.
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
        source: "/:path*",
      },
    ];
  },
  // Do not advertise the framework in a response header.
  poweredByHeader: false,
};

export default nextConfig;
