import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Findlab: Accredited Labs & Field Expeditions",
  description:
    "Reserve calibrated BSL-2 wet labs, mobile field stations, and guided ecological expeditions with instant equipment manifest verification and cold-chain support.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,600,0,0&display=swap"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#f8fafc] text-[#123b5d] font-sans">
        {children}
      </body>
    </html>
  );
}
