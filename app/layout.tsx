import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://tiicemz.com"),
  title: "TIICE | Instalações Industriais e Comandos Elétricos em Moçambique",
  description:
    "Soluções elétricas profissionais em Moçambique. Instalações, manutenção, comandos elétricos, segurança e material elétrico.",
  openGraph: {
    title: "TIICE | Instalações Industriais e Comandos Elétricos em Moçambique",
    description:
      "Soluções elétricas profissionais em Moçambique. Instalações, manutenção, comandos elétricos, segurança e material elétrico.",
    url: "https://tiicemz.com",
    siteName: "TIICE",
    images: [
      {
        url: "/assets/logo.png",
        width: 980,
        height: 360,
        alt: "Logotipo da TIICE"
      }
    ],
    locale: "pt_MZ",
    type: "website"
  },
  icons: {
    icon: "/assets/logo.png",
    apple: "/assets/logo.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-MZ">
      <body>{children}</body>
    </html>
  );
}
