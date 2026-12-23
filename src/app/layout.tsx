import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "COMPROVE — Acesso Administrativo",
  description: "Portal de acesso administrativo COMPROVE.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className="antialiased bg-[#fbfcfa] text-[#143520]">
        {children}
      </body>
    </html>
  );
}
