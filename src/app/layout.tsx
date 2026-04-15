import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EcoHuancayo AI - Smart Waste Management",
  description: "Sistema inteligente de gestión y monitoreo de residuos sólidos urbanos en Huancayo, Junín, Perú.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
