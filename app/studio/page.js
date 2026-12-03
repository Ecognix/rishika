import { Action, Cta } from "../../components/Site";
import { instagramHandle, instagramUrl } from "../../lib/contact";
import { Arrow } from "../../components/Icons";

export const metadata = {
  title: "The Studio | Rishika Interior",
  description:
    "Discover Rishika Interior—a bespoke residential and commercial interior design studio in Guwahati, Assam.",
};

export default function Studio() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          THE DESIGN PRACTICE
        </p>
        <h1>
          Warm minimalism &<br />
          <em>curated living.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Rishika Interior brings together spatial planners, interior stylists, and skilled master craftsmen in Guwahati to create homes filled with quiet luxury and everyday ease.
          </p>
          <span>01 / THE STUDIO</span>
        </div>
      </section>

      <div className="wide-image">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury living space crafted by Rishika Interior"
        />
      </div>

      <section className="section">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">
              <span />
              OUR PRACTICE
            </p>
            <h2>
              Personal spaces.<br />
              <em>Turnkey peace of mind.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">
              At Rishika Interior, we believe a home should reflect the people who inhabit it—never a generic showroom template.
            </p>
            <p>
              Based in Guwahati, Assam, our studio oversees every detail of your interior journey: spatial zoning, 3D photorealistic rendering, custom modular kitchens and wardrobes, lighting design, and meticulous on-site supervision.
            </p>
            <p>
              Whether transforming a compact city apartment, a sprawling family residence, or an intimate boutique workspace, we balance warmth, proportion, and functional storage in equal measure.
            </p>
            <Action href="/contact">BOOK A CONSULTATION</Action>
          </div>
        </div>
      </section>

      {/* Studio Feature */}
      <section className="section designer-section">
        <div className="wrap designer-grid">
          <div className="designer-feature">
            <img
              src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85"
              alt="Curated interior composition by Rishika Interior"
            />
            <div className="designer-photo-shade" />
            <div className="designer-photo-caption">
              <span>RESIDENTIAL & COMMERCIAL INTERIORS</span>
              <strong>100%</strong>
              <span>BESPOKE TURNKEY EXECUTION IN GUWAHATI</span>
            </div>
          </div>
          <div className="designer-copy">
            <p className="eyebrow">
              <span />
              THE STUDIO ETHOS
            </p>
            <h2>
              Rishika<br />
              <em>Interior.</em>
            </h2>
            <p className="designer-role">RESIDENTIAL STYLING · MODULAR JOINERY · TURNKEY INTERIORS</p>
            <p>
              Every project starts with listening closely to how you cook, host, rest, and work. From there, we layer natural woods, warm stone textures, soft textiles, and concealed architectural lighting to craft spaces that feel effortlessly serene.
            </p>
            <p>
              Serving homeowners and boutique businesses across Guwahati and Assam, we pride ourselves on transparent pricing, dependable timelines, and refined finishing.
            </p>
            <a className="action" href={instagramUrl} target="_blank" rel="noopener noreferrer">
              Follow {instagramHandle} on Instagram <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* Guiding Principles */}
      <section className="section values">
        <div className="wrap">
          <p className="eyebrow">
            <span />
            OUR GUIDING PILLARS
          </p>
          <h2>
            Excellence in<br />
            <em>craft, warmth & execution.</em>
          </h2>
          <div className="value-grid">
            <article>
              <span>01</span>
              <h3>Soulful Materiality</h3>
              <p>Selecting authentic wood veneers, natural stones, warm metals, and breathable fabrics that age gracefully.</p>
            </article>
            <article>
              <span>02</span>
              <h3>Human-Centered Flow</h3>
              <p>Every room layout, storage niche, and lighting switch is placed around natural daily movement and comfort.</p>
            </article>
            <article>
              <span>03</span>
              <h3>Turnkey Precision</h3>
              <p>Single-point supervision from 3D concept to final decor placement, delivered transparently and on time.</p>
            </article>
          </div>
          <p className="swipe-hint">Swipe to explore</p>
        </div>
      </section>

      <Cta />
    </>
  );
}
