import { useMemo, useState } from "react";
import { PageHero } from "../components/ui/PageHero";
import { ProjectCard } from "../components/ui/ProjectCard";
import { SectionHeading } from "../components/ui/SectionHeading";
import { Button } from "../components/ui/Button";
import { CTASection } from "../components/ui/CTASection";
import { projects } from "../data/projects";
import { usePageMeta } from "../utils/seo";
import { Icon } from "../components/ui/Icons";

const filters = ["All", "Home services", "Trades & contractors", "Hospitality"];

function filterFor(kind: string): string {
  if (kind.includes("Hospitality")) return "Hospitality";
  if (kind.includes("Trades") || kind.includes("Building") || kind.includes("Carpentry") || kind.includes("Landscaping")) {
    return "Trades & contractors";
  }
  return "Home services";
}

export function WorkPage() {
  usePageMeta("Our Work", "Nine live websites built by V64 Digital across home services, trades and hospitality.");
  const [active, setActive] = useState("All");

  const visible = useMemo(
    () => (active === "All" ? projects : projects.filter((project) => filterFor(project.kind) === active)),
    [active],
  );

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Nine live sites. One dependable foundation."
        description="Each V64digital service website has its own content and imagery, supported by the same component system, contact structure and release process."
        crumbs={[{ label: "Our Work" }]}
        actions={<Button to="/connect/">Start a similar project</Button>}
      >
        <div className="work-hero-count">
          <strong>09</strong>
          <span>live websites</span>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Project index"
            title="Browse the V64 service network."
            description="Open a case study to see the structure, highlights and live site."
          />
          <div className="filter-row" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`filter-chip${active === filter ? " is-active" : ""}`}
                onClick={() => setActive(filter)}
                aria-pressed={active === filter}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visible.map((project, index) => (
              <ProjectCard project={project} index={index} key={project.id} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container standards-panel">
          <div className="standards-copy">
            <p className="eyebrow">Across every project</p>
            <h2>The same useful basics, adapted to each trade.</h2>
            <p>No template look, no generic stock. Just a clear structure filled with the right service content and local project imagery.</p>
            <Button to="/services/">Explore the services</Button>
          </div>
          <div className="standards-grid">
            {[
              "Service-first navigation",
              "Local project photography",
              "Phone, email and WhatsApp routes",
              "Fast mobile layouts",
              "Search-ready page structure",
              "Clear handover notes",
            ].map((item) => (
              <div className="standard-item" key={item}>
                <Icon name="check" size={18} /> <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
