import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "../globals.css";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Xan Kokand | Luxury Michelin Star Experience",
  description: "Experience the pinnacle of Kokand national cuisine at Xan Kokand. A world-class culinary journey in the heart of Tashkent.",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}>) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-full flex flex-col font-sans antialiased selection:bg-[var(--gold-500)] selection:text-black">
        <LenisProvider>
          <NextIntlClientProvider messages={messages}>
            <Navbar />
          <main className="flex-1 w-full">
            {children}
          </main>
          <Footer />
          </NextIntlClientProvider>
        </LenisProvider>
      </body>
    </html>
  );
}
