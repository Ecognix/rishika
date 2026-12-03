import ContactForm from "../../components/ContactForm";
import { instagramHandle, instagramUrl, mapQuery, phoneDisplay, studioAddress, whatsappLink } from "../../lib/contact";
import { Arrow } from "../../components/Icons";

export const metadata = {
  title: "Contact Studio | Rishika Interior",
  description:
    "Connect with Rishika Interior in Guwahati, Assam for bespoke residential and commercial interior design consultations.",
};

export default function Contact() {
  const whatsapp = whatsappLink(
    "Hello Rishika Interior, I would like to book a consultation for an interior design project."
  );

  return (
    <>
      <section className="section contact-section">
        <div className="wrap contact-grid">
          <div>
            <p className="eyebrow">
              <span />
              COMMISSION A SPACE
            </p>
            <h2>
              Tell us about<br />
              <em>your home & vision.</em>
            </h2>
            <p className="contact-copy">
              Share your floor plan details, rooms you wish to design, and preferred aesthetic so our studio can prepare for a thoughtful initial consultation.
            </p>
            <div className="contact-note">
              <span>DIRECT STUDIO LINE</span>
              <p>Prefer an immediate call or WhatsApp chat with our design team?</p>
              {whatsapp ? (
                <a href={whatsapp} className="contact-whatsapp" target="_blank" rel="noopener noreferrer">
                  CONNECT ON WHATSAPP ({phoneDisplay}) <Arrow />
                </a>
              ) : (
                <p className="contact-unavailable">Call / WhatsApp: {phoneDisplay}</p>
              )}
              <p style={{ marginTop: "14px", fontSize: "13px" }}>
                Instagram:{" "}
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 600, textDecoration: "underline" }}
                >
                  {instagramHandle}
                </a>
              </p>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <section className="section location-section">
        <div className="wrap location-grid">
          <div>
            <p className="eyebrow">
              <span />
              STUDIO LOCATION
            </p>
            <h2>
              Serving homes across<br />
              <em>Guwahati, Assam.</em>
            </h2>
            <p className="location-address">{studioAddress}</p>
            <a
              className="action"
              href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open in Google Maps <Arrow />
            </a>
            <p className="map-note">
              On-site walkthroughs and design consultations are scheduled by prior appointment across Guwahati and Assam.
            </p>
          </div>
          <iframe
            title="Map of Guwahati, Assam — Rishika Interior"
            src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </>
  );
}
