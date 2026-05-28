import type { Metadata } from "next";
import { Roboto, Metal_Mania, Bebas_Neue } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Absurd | Band paling absurd",
  description: "Website resmi The Absurd. Menghajar telinga, menyalakan jiwa.",
  icons: {
    icon: "/assets/absurd-removebg-preview.png",
  },
  openGraph: {
    title: "The Absurd | Band paling absurd",
    description:
      "Website resmi The Absurd. Menghajar telinga, menyalakan jiwa.",
    url: "https://theabsurdband.vercel.app",
    siteName: "The Absurd",
    images: [
      {
        url: "/assets/img/pkkmb.jpg",
        width: 1200,
        height: 630,
        alt: "The Absurd Live Performance",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Absurd | Band paling absurd",
    description:
      "Website resmi The Absurd. Menghajar telinga, menyalakan jiwa.",
    images: ["/assets/img/pkkmb.jpg"], 
  },
};

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-roboto",
});

const metalMania = Metal_Mania({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-metal",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bebas",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body
        className={`${roboto.variable} ${metalMania.variable} ${bebasNeue.variable} font-sans bg-[#050505] text-gray-200 overflow-x-hidden selection:bg-[#ff2b2b] selection:text-white`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
