import Link from "next/link";
import { Arrow } from "./Icons";
import { instagramHandle, instagramUrl, mapQuery, studioAddress, whatsappDisplay, whatsappLink } from "../lib/contact";
import Brand from "./Brand";

export function Action({ href, children, light = false }) {
  return (
    <Link href={href} className={`action ${light ? "action-light" : ""}`}>
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}

export function SectionHead({ eyebrow, title, text, action }) {
  return (
    <div className="section-head">
      <div>
        <p className="eyebrow">
          <span />
          {eyebrow}
        </p>
        <h2>{title}</h2>
      </div>
      <div className="section-aside">
        {text && <p>{text}</p>}
        {action}
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }) {
  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      <div className="project-image">
        <img
          src={project.image}
          alt={`Interior design showcase for ${project.title}`}
          loading="lazy"
        />
        <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        <span className="image-arrow">
          <Arrow />
        </span>
      </div>
      <div className="project-meta">
        <span>{project.category}</span>
        <span>INTERIOR STUDY</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.location}</p>
      <span className="project-link">
        Explore this residence <Arrow />
      </span>
    </Link>
  );
}

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap cta-inner">
        <p className="eyebrow">
          <span />
          DESIGNED FOR HOW YOU LIVE
        </p>
        <div className="cta-row">
          <h2>
            Let&apos;s compose your<br />
            <em>dream interior space.</em>
          </h2>
          <Action href="/contact" light>
            COMMISSION A SPACE
          </Action>
        </div>
        <p className="cta-foot">TURNKEY RESIDENTIAL INTERIORS, MODULAR KITCHENS, AND BESPOKE SPATIAL STYLING IN GUWAHATI.</p>
      </div>
    </section>
  );
}

export function Footer() {
  const whatsapp = whatsappLink("Hello Rishika Interior, I would like to discuss an interior design project.");
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-about">
            <Brand footer />
            <p>
              Rishika Interior is a bespoke interior design studio in Guwahati crafting warm, refined residential sanctuaries, modular kitchens, and boutique commercial spaces.
            </p>
            <span className="footer-tagline">RESIDENTIAL INTERIORS · MODULAR JOINERY · TURNKEY STYLING · GUWAHATI</span>
          </div>
          <div className="footer-links">
            <div>
              <small>STUDIO</small>
              <Link href="/studio">The studio</Link>
              <Link href="/projects">Selected projects</Link>
              <Link href="/services">Our services</Link>
              <Link href="/contact">Commission a space</Link>
            </div>
            <div>
              <small>DIRECT INQUIRY</small>
              {whatsapp && (
                <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                  WhatsApp: {whatsappDisplay}
                </a>
              )}
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
                Instagram: {instagramHandle}
              </a>
              <Link href="/contact">Book a design consultation</Link>
            </div>
            <div>
              <small>STUDIO LOCATION</small>
              <a
                className="footer-address"
                href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {studioAddress}
              </a>
              <Link href="/contact">View map & directions</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} RISHIKA INTERIOR. ALL RIGHTS RESERVED.</span>
          <span>GUWAHATI · ASSAM · INDIA</span>
        </div>
      </div>
    </footer>
  );
}
