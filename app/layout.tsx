import type { Metadata } from "next";
import { Montserrat, DM_Sans, Lora, DM_Serif_Text } from "next/font/google";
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

const dmSerifText = DM_Serif_Text({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif-var",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vyomeshiyengar.com"),
  title: "Vyomesh Iyengar",
  description:
    "Portfolio of Vyomesh Iyengar, a technologist looking for a Summer 2027 internship and a 2027-28 fellowship at the intersection of tech and government.",
  openGraph: {
    title: "Vyomesh Iyengar",
    description:
      "Portfolio of Vyomesh Iyengar, a technologist looking for a Summer 2027 internship and a 2027-28 fellowship at the intersection of tech and government.",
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
      className={`${montserrat.variable} ${dmSans.variable} ${lora.variable} ${dmSerifText.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-offwhite text-navy">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
