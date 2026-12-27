import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./styles.css";
import { pageLocale } from "@/lib/request";

export const metadata: Metadata = { 
  title: "STYLIEN | Premium Fashion",
  description: "Affordable premium fashion for the modern wardrobe"
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={await pageLocale()}>
      <body>{children}</body>
    </html>
  );
}