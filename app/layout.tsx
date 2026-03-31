import type { Metadata } from "next";
import Script from "next/script";

import { MotionProvider } from "@/components/marketing";

import "./globals.css";

export const metadata: Metadata = {
  title: "Wrangle Homepage Recreation",
  description:
    "Scaffold for a faithful recreation of the published Wrangle.ai homepage.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Script src="https://mcp.figma.com/mcp/html-to-design/capture.js" strategy="afterInteractive" />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
