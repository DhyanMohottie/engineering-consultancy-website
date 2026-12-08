import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetail } from "@/components/ProjectDetail";
import { PageHeader } from "@/components/ui";
import { getProject, projects } from "@/data/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return { title: p ? `${p.title} (Sample Project)` : undefined };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHeader eyebrow={`${p.category} · ${p.location}`} title={p.title}>
        {p.description}
      </PageHeader>
      <ProjectDetail p={p} />
    </>
  );
}
