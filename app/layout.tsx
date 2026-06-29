import type { Metadata } from "next";
import { Montserrat, DM_Sans, Lora, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat-var",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans-var",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora-var",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif-var",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vyomesh Iyengar",
  description:
    "Portfolio of Vyomesh Iyengar — Product Manager and Designer. Management Engineering graduate from University of Waterloo.",
  openGraph: {
    title: "Vyomesh Iyengar",
    description:
      "Portfolio of Vyomesh Iyengar — Product Manager and Designer.",
    url: "https://vyomeshiyengar.com",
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
      className={`${montserrat.variable} ${dmSans.variable} ${lora.variable} ${dmSerifDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-navy">
        {children}
      </body>
    </html>
  );
}
