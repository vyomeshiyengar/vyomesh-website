import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { projects } from "@/data/projects";
import WorkPageClient from "./WorkPageClient";

export const metadata: Metadata = {
  title: "Work — Vyomesh Iyengar",
  description:
    "Product design, product management, and venture capital work by Vyomesh Iyengar.",
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1">
        <WorkPageClient projects={projects} />
      </main>
      <Footer />
    </>
  );
}
