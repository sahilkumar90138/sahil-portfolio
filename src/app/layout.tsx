import type { Metadata } from "next";
import { JetBrains_Mono, Outfit, Playfair_Display, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

const geistSans = Plus_Jakarta_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Outfit({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const playfair = Playfair_Display({
  variable: "--font-editorial",
  subsets: ["latin"],
  style: ["italic"],
  weight: ["600", "700"],
});

const syne = Syne({
  variable: "--font-hero-name",
  subsets: ["latin"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: "SAHIL VISHWAS — Portfolio",
  description:
    "Interactive 3D portfolio of Sahil Vishwas, Student & Aspiring Developer in Computer Science & Engineering.",
  keywords: [
    "Sahil Vishwas",
    "Portfolio",
    "Computer Science and Engineering",
    "Web Developer",
    "Three.js",
    "Next.js",
  ],
  openGraph: {
    title: "SAHIL VISHWAS — Interactive Portfolio",
    description:
      "Student & Aspiring Developer | Computer Science & Engineering",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${playfair.variable} ${syne.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0d12] text-[#f4f4f6] selection:bg-[#e07a5f]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
