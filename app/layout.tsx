import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";

/* ============================================================
   Fontes (Google Fonts via next/font — self-hosted, sem <link>)
   ============================================================ */
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-title",
  display: "swap",
});

const inter = Inter({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

/* ============================================================
   SEO — foco em "hambúrguer Pituba Salvador"
   ============================================================ */
const SITE_URL = "https://71burguer.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "71Burguer — Hambúrguer Artesanal em Pituba, Salvador",
    template: "%s | 71Burguer",
  },
  description:
    "Três carnes, muito cheddar e feito na hora. O burguer mais farto de Pituba, Salvador — BA. Peça agora pelo WhatsApp com entrega rápida e quentinho.",
  keywords: [
    "hambúrguer Pituba",
    "hambúrguer Salvador",
    "burger Pituba",
    "delivery hambúrguer Salvador",
    "lanche Pituba",
    "melhor hambúrguer Pituba",
    "71Burguer",
    "hamburgueria Salvador",
    "combo hambúrguer Pituba",
  ],
  authors: [{ name: "71Burguer" }],
  creator: "71Burguer",
  applicationName: "71Burguer",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "71Burguer",
    title: "71Burguer — Hambúrguer Artesanal em Pituba, Salvador",
    description:
      "Três carnes, muito cheddar e feito na hora. O burguer mais farto de Pituba. Peça agora pelo WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "71Burguer — Hambúrguer Artesanal em Pituba, Salvador",
    description:
      "Três carnes, muito cheddar e feito na hora. O burguer mais farto de Pituba. Peça agora pelo WhatsApp.",
  },
  robots: {
    index: true,
    follow: true,
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#1A1A1A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${bebasNeue.variable} ${inter.variable}`}>
      <body className="bg-dark text-light font-body antialiased">
        {children}
      </body>
    </html>
  );
}
