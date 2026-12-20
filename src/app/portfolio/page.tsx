import type { Metadata } from "next";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { hasSampleProjects } from "@/data/projects";
import { DemoNotice, PageHeader } from "@/components/ui";
import { CtaBanner } from "@/components/HomeSections";

export const metadata: Metadata = { title: "Portfolio" };

export default function PortfolioPage() {
  return (
    <>
      <PageHeader eyebrow="Portfolio" title="Professional Portfolio">
        A showcase of construction, engineering, and infrastructure-related project experience built through decades of
        practical industry involvement.
      </PageHeader>
      <section className="section" aria-label="Project portfolio">
        <div className="container-x">
          {hasSampleProjects && (
            <DemoNotice className="mx-auto mb-10 max-w-3xl">
              <strong>Demonstration / sample portfolio:</strong> entries marked &quot;Site Photograph&quot; use real site
              photographs. Entries marked &quot;Sample Project&quot; are fictional demonstration entries, not verified
              client projects, and do not represent work completed by the actual client; they will be replaced with real
              project information once provided.
            </DemoNotice>
          )}
          <PortfolioGrid />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
