import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProfileGen - Assessment Platform",
  description: "Professioneel assessment platform voor persoonlijkheidsanalyse",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
