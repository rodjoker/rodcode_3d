import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import JsonLd from "./components/JsonLd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://tudominio.com'),
  title: "RodCode — Rodolfo Rodriguez | Programador Web FullStack",
  description: "Soy Rodolfo Rodriguez (RodCode), programador web FullStack. Desarrollo interfaces modernas con React, Next.js y Three.js, backend con Node.js y Python, y despliegues en AWS y Google Cloud.",
  keywords: ["desarrollador web", "programador FullStack", "React", "Next.js", "Three.js", "Tailwind CSS", "Node.js", "NestJS", "FastAPI", "AWS", "Google Cloud", "MongoDB", "PostgreSQL", "Supabase", "portafolio RodCode"],
  openGraph: {
    title: "RodCode — Rodolfo Rodriguez | Programador Web FullStack",
    description: "Interfaces y experiencias 3D interactivas con Next.js + Three.js. Desarrollo backend y despliegue en cloud.",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://tudominio.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <JsonLd />
        {children}
      </body>
    </html>
  );
}
