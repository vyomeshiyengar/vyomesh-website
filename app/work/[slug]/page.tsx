import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { caseStudies } from "@/data/caseStudies";
import { projects } from "@/data/projects";
import CaseStudyLayout from "@/components/case-study/CaseStudyLayout";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);
  return {
    title: cs
      ? `${cs.subtitle} — Vyomesh Iyengar`
      : "Work — Vyomesh Iyengar",
    description: cs?.subtitle,
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const cs = caseStudies.find((c) => c.slug === slug);

  if (!cs) {
    // Check if it's an external-only project card
    const project = projects.find((p) => p.slug === slug);
    if (project?.ctaKind === "external" && project.externalUrl) {
      // Can't redirect in a server component during static export easily,
      // so just show not found. External cards don't have case study pages.
    }
    return notFound();
  }

  return <CaseStudyLayout caseStudy={cs} />;
}
