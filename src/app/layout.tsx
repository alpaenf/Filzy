import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Filzy: Alat File di Browser",
  description:
    "Kompres, konversi, gabung, pisah, dan olah file langsung di browser tanpa unggah ke server.",
  keywords: [
    "alat file",
    "kompres gambar",
    "gabung pdf",
    "hapus background",
    "konversi file",
    "file tools",
  ],
  openGraph: {
    title: "Filzy: Alat File di Browser",
    description: "Olah gambar, PDF, dokumen, dan video langsung di browser tanpa unggah ke server.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${poppins.variable} font-sans antialiased`}>
        <ThemeProvider>
          <LanguageProvider>
            <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-950 text-slate-900 dark:text-slate-50 transition-colors duration-200">
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
