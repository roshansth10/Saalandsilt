import type { Metadata } from "next";
import { Newsreader, Source_Sans_3 } from "next/font/google";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ReservationProvider } from "@/components/layout/ReservationContext";
import { PageTransition } from "@/components/layout/PageTransition";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ReservationDrawer } from "@/components/layout/ReservationDrawer";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-source-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Saal & Silt — A Chitwan Wilderness Retreat",
    template: "%s — Saal & Silt",
  },
  description:
    "A contemporary wilderness retreat concept shaped by the Sal forests, braided river floodplains, grasslands, and living Tharu heritage of Chitwan, Nepal.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${sourceSans.variable}`}
    >
      <body className="bg-[#F1EBDD] font-sans text-[#203B30] antialiased">
        <SmoothScroll>
          <ReservationProvider>
            <Navbar />
            <PageTransition>
              <main>{children}</main>
              <Footer />
            </PageTransition>
            <ReservationDrawer />
          </ReservationProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
