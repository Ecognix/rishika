import Link from "next/link";
import { approach, projects, services } from "../lib/data";
import { Action, Cta, ProjectCard, SectionHead } from "../components/Site";
import { Arrow } from "../components/Icons";
import { rooms } from "../lib/rooms";

const heroSlides = [
  "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?auto=format&fit=crop&w=1920&q=85",
  "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1920&q=85",
];

export default function Home() {
  return (
    <>
      {/* Hero Section with continuous video-like Ken Burns motion */}
      <section className="hero">
        <div className="hero-image">
          {heroSlides.map((image, index) => (
            <img
              className={`hero-slide hero-slide-${index + 1}`}
              key={image}
              src={image}
              alt={index === 0 ? "Bespoke luxury interior design by Rishika Interior in Guwahati" : ""}
              fetchPriority={index === 0 ? "high" : "auto"}
            />
          ))}
          <div className="hero-overlay" />
        </div>
        <div className="wrap hero-content">
          <p className="eyebrow light">
            <span />
            BESPOKE INTERIORS · SPATIAL STYLING · GUWAHATI
          </p>
          <h1>
            Interiors composed<br />
            <em>for soulful living.</em>
          </h1>
          <p className="hero-copy">
            Rishika Interior crafts warm, refined residences, modular kitchens, and boutique commercial spaces across Guwahati—blending tactile materials, sculpted lighting, and turnkey precision.
          </p>
          <div className="hero-actions">
            <Action href="/projects" light>
              Explore our portfolio
            </Action>
            <Link className="hero-secondary" href="/studio">
              The studio & ethos <Arrow />
            </Link>
          </div>
          <div className="hero-bottom">
            <span>RISHIKA INTERIOR · GUWAHATI</span>
            <span>
              SCROLL TO DISCOVER <span className="down-arrow">↓</span>
            </span>
          </div>
        </div>
        <span className="hero-side">RESIDENTIAL INTERIORS · TURNKEY STYLING</span>
      </section>

      {/* Intro Section */}
      <section className="section intro">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">
              <span />
              THE RISHIKA SIGNATURE
            </p>
            <h2>
              Tactile warmth<br />
              <em>meets modern restraint.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">
              Great interior design is felt before it is noticed—in the softness of morning light across linen, the grain of natural oak, and the calm rhythm of an uncluttered room.
            </p>
            <p>
              At Rishika Interior in Guwahati, Assam, we approach every home and commercial suite as a personal sanctuary. From bespoke modular kitchens and walk-in wardrobes to ambient false ceilings and curated furniture, we guide each commission seamlessly from initial moodboard to turnkey handover.
            </p>
            <Action href="/studio">ABOUT THE STUDIO</Action>
          </div>
        </div>
        <div className="wrap intro-rule">
          <span>TURNKEY RESIDENTIAL INTERIORS</span>
          <span>MODULAR JOINERY & CURATED STYLING</span>
          <span>01 — 03</span>
        </div>
      </section>

      {/* Featured Projects Portfolio */}
      <section className="section work-section">
        <div className="wrap">
          <SectionHead
            eyebrow="SELECTED COMMISSIONS"
            title={
              <>
                Rooms shaped with<br />
                <em>character and calm.</em>
              </>
            }
            text="Explore our recent turnkey residential transformations, modular kitchens, and boutique studio interiors across Guwahati."
            action={<Action href="/projects">VIEW COMPLETE PORTFOLIO</Action>}
          />
          <div className="project-grid">
            {projects.slice(0, 3).map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} />
            ))}
          </div>
          <p className="disclaimer">
            Curated interior design showcases, bespoke joinery studies, and turnkey residential styling by Rishika Interior.
          </p>
        </div>
      </section>

      {/* Spaces & Disciplines Section */}
      <section className="section spaces-section" id="spaces">
        <div className="wrap">
          <SectionHead
            eyebrow="SPACES WE CRAFT"
            title={
              <>
                Thoughtful design for<br />
                <em>every corner of your home.</em>
              </>
            }
            text="From statement living lounges and ergonomic modular kitchens to restful master suites and custom wardrobes."
            action={<Action href="/services">View all services</Action>}
          />
          <div className="spaces-grid">
            {rooms.map((room, i) => (
              <Link key={room.slug} className="space-card" href={`/spaces/${room.slug}`}>
                <img src={room.photos[0]} alt="" loading="lazy" />
                <div className="space-shade" />
                <span className="space-number">0{i + 1} /</span>
                <div className="space-copy">
                  <p>{room.note}</p>
                  <h3>{room.title}</h3>
                  <span>
                    Explore gallery <Arrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="disclaimer">Representative interior concepts, custom woodwork, and spatial styling by Rishika Interior.</p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="philosophy">
        <div className="philosophy-image">
          <img
            src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1600&q=85"
            alt="Warm earth-toned living room interior curated by Rishika Interior"
            loading="lazy"
          />
        </div>
        <div className="philosophy-copy">
          <p className="eyebrow light">
            <span />
            OUR DESIGN PHILOSOPHY
          </p>
          <h2>
            Timeless materials.<br />
            <em>Effortless living.</em>
          </h2>
          <p>
            Trends fade, but honest materials—natural timber veneers, travertine stone, warm brass accents, and breathable textiles—age with grace. We design interiors that feel grounded today and enduring years from now.
          </p>
          <Action href="/studio" light>
            OUR ETHOS
          </Action>
          <span className="philosophy-number">01 / 03</span>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services-section">
        <div className="wrap">
          <SectionHead
            eyebrow="WHAT WE DO"
            title={
              <>
                Comprehensive<br />
                <em>interior capabilities.</em>
              </>
            }
            text="Whether transforming a new apartment from bare shell to move-in ready, or refreshing a signature room."
            action={<Action href="/services">All services</Action>}
          />
          <div className="service-cards">
            {services.map((service) => (
              <Link key={service.number} href="/services" className="service-card">
                <span className="service-card-number">{service.number} /</span>
                <Arrow className="service-card-arrow" />
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-card-link">
                  Learn more <Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* The Rishika Advantage */}
      <section className="section difference-section">
        <div className="wrap">
          <SectionHead
            eyebrow="THE RISHIKA STANDARD"
            title={
              <>
                Crafted with<br />
                <em>unwavering care.</em>
              </>
            }
            text="Why discerning homeowners and boutique brands across Guwahati trust Rishika Interior."
          />
          <div className="difference-grid">
            <article>
              <span>01 /</span>
              <h3>Bespoke Material Curation</h3>
              <p>Handpicked veneers, matte laminates, Italian marbles, and textured wall finishes curated to suit Assam’s climate and your taste.</p>
            </article>
            <article>
              <span>02 /</span>
              <h3>Photorealistic 3D Previews</h3>
              <p>Experience lighting, proportions, and color harmonies in true-to-life 3D visuals before a single board is cut on site.</p>
            </article>
            <article>
              <span>03 /</span>
              <h3>Transparent Itemized BOQ</h3>
              <p>Clear cost breakdowns, branded hardware specifications, and milestone schedules with zero hidden surprises.</p>
            </article>
            <article>
              <span>04 /</span>
              <h3>White-Glove Turnkey Delivery</h3>
              <p>Dedicated on-site supervision of carpentry, electrical, ceiling, and painting teams for a spotless, on-time handover.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section process-section">
        <div className="wrap">
          <SectionHead
            eyebrow="OUR WORKFLOW"
            title={
              <>
                From moodboard<br />
                <em>to move-in day.</em>
              </>
            }
            text="Our structured four-step interior design process ensures creative clarity, material quality, and calm execution."
            action={<Action href="/services">Explore workflow</Action>}
          />
          <div className="process-cards">
            {approach.map((step) => (
              <article key={step.number}>
                <span>{step.number} /</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section faq-section">
        <div className="wrap faq-grid">
          <div>
            <p className="eyebrow">
              <span />
              PROJECT INQUIRIES
            </p>
            <h2>
              Frequently<br />
              <em>asked questions.</em>
            </h2>
            <p>Everything you need to know about commissioning Rishika Interior for your home or workspace in Guwahati.</p>
            <Action href="/contact">Draft your design brief</Action>
          </div>
          <div className="faq-list">
            <details>
              <summary>
                What interior services does Rishika Interior offer?<span aria-hidden="true">+</span>
              </summary>
              <p>
                We offer full-home turnkey interior design, modular kitchens, custom wardrobes, false ceiling & lighting design, 3D interior visualization, and boutique commercial fit-outs.
              </p>
            </details>
            <details>
              <summary>
                Do you handle both design and complete execution?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Yes. Our turnkey model covers everything—concept moodboards, 3D renders, material sourcing, skilled carpentry, false ceiling, electricals, painting, and final soft-furnishing styling.
              </p>
            </details>
            <details>
              <summary>
                How long does a typical 3BHK interior project take?<span aria-hidden="true">+</span>
              </summary>
              <p>
                Depending on the scope of custom joinery and civil modifications, most residential interior commissions are completed within 8 to 14 weeks from design sign-off.
              </p>
            </details>
            <details>
              <summary>
                How can we book an initial consultation in Guwahati?<span aria-hidden="true">+</span>
              </summary>
              <p>
                You can call or message us on WhatsApp at +91 99546 55661, reach out on Instagram (@rishika.interior), or submit your project brief on our Contact page to schedule a site visit.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* Creed Section (Dark with Faded Dots) */}
      <section className="quote-section">
        <div className="wrap">
          <p className="eyebrow">
            <span />
            THE STUDIO CREED
          </p>
          <blockquote>
            “A well-designed room does not demand attention; <em>it quietly elevates</em> every moment lived inside it.”
          </blockquote>
          <p className="quote-sign">
            RISHIKA INTERIOR <span>—</span> GUWAHATI, ASSAM
          </p>
        </div>
      </section>

      <Cta />
    </>
  );
}
