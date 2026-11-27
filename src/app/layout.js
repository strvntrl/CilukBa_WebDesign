import { Sora, Manrope } from "next/font/google";
import "./globals.css";
import { BackdropFX } from "@/components/fx/BackdropFX";
import { PageTransition } from "@/components/fx/PageTransition";

const display = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: {
    default: "CilukBa — Looking Back, Celebrating the Past",
    template: "%s · CilukBa",
  },
  description:
    "CilukBa adalah rumah digital untuk kenanganmu: susun timeline tahun demi tahun, simpan foto dan cerita, lalu bagikan halaman kenangan yang bisa dijelajahi siapa saja.",
  keywords: ["timeline kenangan", "memori", "scrapbook digital", "CilukBa"],
  openGraph: {
    title: "CilukBa — Looking Back, Celebrating the Past",
    description: "Your personal page to show the precious moments in your life.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#050409",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-[100svh] antialiased">
        <BackdropFX />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink-900"
        >
          Lewati ke konten
        </a>
        <PageTransition>
          <div id="main" className="relative z-10">
            {children}
          </div>
        </PageTransition>
      </body>
    </html>
  );
}
