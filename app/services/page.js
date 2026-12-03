import { approach, services } from "../../lib/data";
import { Cta } from "../../components/Site";

export const metadata = {
  title: "Interior Services | Rishika Interior",
  description:
    "Explore our turnkey interior design, modular kitchen, custom wardrobe, lighting, and commercial styling services in Guwahati.",
};

export default function Services() {
  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          INTERIOR DISCIPLINES
        </p>
        <h1>
          From moodboard<br />
          <em>to finished sanctuary.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>
            Complete turnkey residential interiors, bespoke modular kitchens, custom wardrobes, architectural lighting, and boutique commercial fit-outs.
          </p>
          <span>03 / WHAT WE DELIVER</span>
        </div>
      </section>

      <section className="section services-detail">
        <div className="wrap">
          <div className="service-list">
            {services.map((service) => (
              <article key={service.number}>
                <span>{service.number}</span>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="wrap">
          <p className="eyebrow">
            <span />
            HOW WE WORK
          </p>
          <h2>
            A calm, structured<br />
            <em>design journey.</em>
          </h2>
          <div className="value-grid approach-grid">
            {approach.map((step) => (
              <article key={step.number}>
                <span>{step.number} /</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
          <p className="swipe-hint">Swipe to explore</p>
        </div>
      </section>

      <Cta />
    </>
  );
}
