import type { Metadata } from "next";
import { Poppins, Cormorant_SC } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ScrollToTop } from "@/components/scroll-to-top";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const cormorant = Cormorant_SC({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "OuXiu — Bringing Your Vision To Life",
    template: "%s · OuXiu",
  },
  description:
    "OuXiu Fashion — China and Bangladesh dual-production apparel manufacturer specializing in lingerie, athleisure, fashion wear and accessories. Seamless knitting, cut-and-sew, end-to-end OEM/ODM solutions.",
  keywords: [
    "OuXiu",
    "apparel manufacturer",
    "lingerie",
    "athleisure",
    "seamless knitting",
    "OEM ODM",
    "China garment factory",
    "Bangladesh apparel",
  ],
  icons: {
    icon: [{ url: "/seo/favicon.jpg", type: "image/jpeg" }],
    apple: [{ url: "/seo/favicon.jpg" }],
  },
  openGraph: {
    title: "OuXiu — Bringing Your Vision To Life",
    description:
      "China and Bangladesh dual-production apparel manufacturer. Lingerie, athleisure, fashion wear, accessories.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <ScrollToTop />
      </body>
    </html>
  );
}
