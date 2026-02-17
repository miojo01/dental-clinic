import "./globals.css";
import { Geist } from "next/font/google"; // Importação correta no Next.js 15/16
import type { Metadata } from "next";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Dra. Ana Carolina Bechel | Odontologia em Canoinhas",
  description: "Odontologia de alta performance com foco em estética e bem-estar em Canoinhas.",
  icons: {
    // O "?v=1" força o navegador a limpar o cache e ler o novo ícone
    icon: "/icon.svg?v=1", 
    apple: "/icon.svg?v=1",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={geistSans.variable}>
      <body className="antialiased selection:bg-teal-100 font-sans">
        {/* Textura e Gradientes para profundidade */}
        <div className="fixed inset-0 z-[-1] opacity-[0.02] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/p6.png')]" />
        
        <div className="fixed inset-0 z-[-2] pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(at_0%_0%,rgba(13,148,136,0.05)_0px,transparent_50%)]" />
          <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(at_100%_100%,rgba(15,23,42,0.03)_0px,transparent_50%)]" />
        </div>

        {children}
      </body>
    </html>
  );
}