import Link from "next/link";
import { notFound } from "next/navigation";
import { rooms } from "../../../lib/rooms";
import { Action, Cta, SectionHead } from "../../../components/Site";

export function generateStaticParams() {
  return rooms.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const room = rooms.find((item) => item.slug === slug);
  return {
    title: `${room?.title || "Space"} | Rishika Interior`,
    description: room?.intro || "Bespoke interior design spaces by Rishika Interior in Guwahati.",
  };
}

export default async function SpacePage({ params }) {
  const { slug } = await params;
  const index = rooms.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();

  const room = rooms[index];
  const next = rooms[(index + 1) % rooms.length];

  return (
    <>
      <section className="page-hero wrap">
        <p className="eyebrow">
          <span />
          INTERIOR COLLECTION
        </p>
        <h1>
          {room.title}
          <em>.</em>
        </h1>
        <div className="page-hero-bottom">
          <p>{room.intro}</p>
          <Link href="/#spaces">ALL SPACES</Link>
        </div>
      </section>

      <div className="wide-image project-hero-image">
        <img src={room.photos[0]} alt={`Bespoke ${room.title.toLowerCase()} by Rishika Interior`} />
      </div>

      <section className="section">
        <div className="wrap intro-grid">
          <div>
            <p className="eyebrow">
              <span />
              MATERIAL & DESIGN SCOPE
            </p>
            <h2>
              Crafted for<br />
              <em>lasting elegance.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p className="lead">{room.description}</p>
            <p>
              Every space is modeled in 3D, paired with curated finishes, and executed under dedicated supervision. Connect with our studio to begin your transformation.
            </p>
            <Action href="/contact">COMMISSION THIS SPACE</Action>
          </div>
        </div>
      </section>

      <section className="section values">
        <div className="wrap">
          <SectionHead
            eyebrow="SIGNATURE DETAILS"
            title={
              <>
                Elements that define<br />
                <em>quiet luxury.</em>
              </>
            }
          />
          <div className="value-grid">
            {room.details.map(([title, text], i) => (
              <article key={title}>
                <span>0{i + 1} /</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <p className="swipe-hint">Swipe to explore</p>
        </div>
      </section>

      <section className="section room-gallery-section">
        <div className="wrap">
          <SectionHead
            eyebrow="CURATED GALLERY"
            title={
              <>
                Visual inspiration &<br />
                <em>material harmonies.</em>
              </>
            }
            text="Explore our expanded collection of interior compositions, modular finishes, and warm lighting schemes."
          />
          <div className="room-gallery">
            {room.photos.map((image, i) => (
              <figure key={`${image}-${i}`}>
                <img
                  src={image}
                  alt={`Rishika Interior ${room.title} inspiration ${i + 1}`}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
          <p className="disclaimer">
            Curated interior studies and styling directions reflecting the aesthetic vision of Rishika Interior.
          </p>
        </div>
      </section>

      <section className="section next-project wrap">
        <p className="eyebrow">
          <span />
          EXPLORE ANOTHER SPACE
        </p>
        <h2>
          {next.title}
          <em>.</em>
        </h2>
        <Action href={`/spaces/${next.slug}`}>VIEW THIS COLLECTION</Action>
      </section>

      <Cta />
    </>
  );
}
