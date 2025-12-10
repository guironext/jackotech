import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "JakoTech - Solutions Numériques & Technologiques",
  description:
    "Conception, développement et gestion de solutions numériques, digitalisation de services, plateformes de jeux en ligne, applications mobiles et conseil en stratégie digitale au Burkina Faso et à l'étranger.",
  icons: {
    icon: "/logo4.jpg",
    shortcut: "/logo4.jpg",
    apple: "/logo4.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
