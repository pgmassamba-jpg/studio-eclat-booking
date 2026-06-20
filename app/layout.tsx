import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Studio Éclat — Réservation",
  description: "Réservez votre moment beauté en toute simplicité."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
