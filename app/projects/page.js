import { projects } from "../../lib/data";
import { Cta, ProjectCard } from "../../components/Site";

export const metadata = {
  title: "Selected Work | Rishika Interior",
  description:
    "Explore Rishika Interior's portfolio of residential interiors, modular kitchens, luxury suites, and boutique studios in Guwahati.",
};

export default function Projects() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          PORTFOLIO ARCHIVE
        </p>
        <h1>
          Interiors crafted with<br />
          <em>warmth and intention.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Browse our curated collection of full-home transformations, modular culinary spaces, master suites, and boutique commercial interiors.
          </p>
          <span>02 / THE ARCHIVE</span>
        </div>
      </section>

      <section className="section projects-page">
        <div className="wrap">
          <div className="project-grid all-projects">
            {projects.map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <p className="disclaimer">
            Curated residential and commercial interior studies executed by Rishika Interior in Guwahati, Assam.
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
