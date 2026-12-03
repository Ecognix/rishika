import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "../../../lib/data";
import { Action, Cta } from "../../../components/Site";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: `${project?.title || "Project"} | Rishika Interior`,
    description: project?.description || "Bespoke interior design by Rishika Interior in Guwahati.",
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          INTERIOR STUDY / {project.category.toUpperCase()}
        </p>
        <h1>
          {project.title}
          <em>.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>{project.description}</p>
          <Link href="/projects">BACK TO ALL PROJECTS ↗</Link>
        </div>
      </section>

      <div className="wide-image project-hero-image">
        <img src={project.image} alt={`Interior styling and execution for ${project.title}`} />
      </div>

      <section className="section">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">
              <span />
              DESIGN & STYLING SCOPE
            </p>
            <h2>
              Composed for<br />
              <em>everyday luxury.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">{project.description}</p>
            <p>{project.detail}</p>
            <p className="disclaimer">
              Spatial planning, custom joinery, lighting design, and turnkey styling by Rishika Interior.
            </p>
          </div>
        </div>
      </section>

      <div className="wrap secondary-image">
        <img
          src={project.secondary}
          alt={`Detailed interior craftsmanship for ${project.title}`}
          loading="lazy"
        />
      </div>

      <section className="section next-project wrap">
        <p className="eyebrow">
          <span />
          NEXT IN ARCHIVE
        </p>
        <h2>
          {next.title}
          <em>.</em>
        </h2>
        <Action href={`/projects/${next.slug}`}>EXPLORE THIS RESIDENCE</Action>
      </section>

      <Cta />
    </>
  );
}
