import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
// 제목 글꼴. 글자 묶음마다 파일이 나뉘어 있어 화면에 나온 글자만 받는다.
import "@fontsource/do-hyeon/400.css";
import "./globals.css";
// Let Client Component SSR .suspend() queryFn execute Server Functions in the same request scope.
import "@/lib/server-action/ssr-bridge";
import { ReactGrabInit } from "@/lib/components/react-grab-init";
import { SandboxBridge } from "@/lib/components/sandbox-bridge";
import { ServiceWorkerRegister } from "@/lib/components/service-worker-register";
import { RootLayout } from "@/lib/layout";
import { JsonLd, rootMetadata, siteConfig, websiteJsonLd } from "@/lib/seo";
import { config } from "@/server/config";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

// Set maximum execution time for server actions and routes (5 minutes)
export const maxDuration = 300;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = rootMetadata(config.SITE_URL);

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={siteConfig.lang} className={pretendard.variable}>
      <body className="antialiased">
        <JsonLd data={websiteJsonLd()} />
        <RootLayout>
          {/* Global dynamic boundary: let service layouts/pages read request data without breaking the static shell. */}
          <Suspense fallback={null}>{children}</Suspense>
        </RootLayout>
        <ReactGrabInit />
        <SandboxBridge />
        <ServiceWorkerRegister />
      </body>
    </html>
  );
}
