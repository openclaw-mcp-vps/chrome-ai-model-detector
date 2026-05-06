import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Model Detector — Find Hidden Browser AI Models",
  description: "Detect AI models silently installed by browsers without your consent. Protect your privacy with real-time scanning and alerts."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0242a3ea-8506-47a9-bbaf-36fc5984c8cd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  );
}
