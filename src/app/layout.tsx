import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Matelor — Nos parfums",
  description: "Découvrez la collection de parfums Matelor.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
