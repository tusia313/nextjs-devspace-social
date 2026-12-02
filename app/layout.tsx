import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import NavMenu from "@/components/NavMenu";

const fraunces = Fraunces({
  subsets: ["latin", "latin-ext"], // latin-ext obsługuje polskie znaki (ą, ć, ę, ł, ó, ś, ź, ż)
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DevSpace Social",
  description: "Full-stack social networking app built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>

      {/* Ciało dokumentu — tutaj trafia wszystko, co widzi użytkownik */}
      <body className="min-h-screen bg-page font-sans text-ink antialiased">

        {/* Nasz komponent nawigacji. Ponieważ jest w RootLayout, wyświetla się na KAŻDEJ podstronie
              i nie przeładowuje się przy przechodzeniu między zakładkami. */}
        <NavMenu />

        {/* Semantyczny znacznik <main> oznacza główną treść strony (ważne dla WCAG/a11y).
              {children} to specjalne miejsce, w które Next.js automatycznie wstrzykuje
              zawartość aktualnie otwartej podstrony (czyli odpowiedniego pliku page.tsx). */}
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
      </body>
    </html>
  );
}