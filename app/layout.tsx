import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Votre Moment Beauté — Réservation",
  description: "Réservez votre soin des mains et des pieds en ligne."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}</body></html>;
}
