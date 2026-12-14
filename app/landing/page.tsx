import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import ProfileHighlights from "@/components/landing/ProfileHighlights";
import FeaturedProjects from "@/components/landing/FeaturedProjects";
import AdventureLinks from "@/components/landing/AdventureLinks";

export const metadata: Metadata = {
  title: "Vyomesh Iyengar — Product & Design",
  description:
    "Portfolio of Vyomesh Iyengar, a technologist looking for a Summer 2027 internship and a 2027-28 fellowship at the intersection of tech and government.",
};

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1">
        <Hero />
        <ProfileHighlights />
        <FeaturedProjects />
        <AdventureLinks />
      </main>
      <Footer />
    </>
  );
}
