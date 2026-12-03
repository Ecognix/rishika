"use client";

import { useState } from "react";
import { Arrow } from "./Icons";
import { whatsappLink } from "../lib/contact";

export default function ContactForm() {
  const [brief, setBrief] = useState("");
  const [status, setStatus] = useState("");

  function makeBrief(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const text = `Hello Rishika Interior,\n\nMy name is ${data.get("name")}.\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nService required: ${data.get("type")}\nProject location: ${data.get("location") || "Guwahati, Assam"}\nCarpet / Floor area: ${data.get("area") || "Not specified"}\nApproximate budget: ${data.get("budget") || "Not specified"}\nTarget timeline: ${data.get("timeline") || "Not specified"}\nMoodboard / Reference link: ${data.get("reference") || "None"}\n\nInterior Design Brief:\n${data.get("message")}`;
    setBrief(text);
    setStatus("");
  }

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(brief);
      setStatus("Brief copied! You can paste it directly into WhatsApp or an email to Rishika Interior.");
    } catch {
      setStatus("Could not copy automatically. Please select and copy the text below.");
    }
  }

  return (
    <div>
      <form className="contact-form" onSubmit={makeBrief}>
        <div className="form-grid">
          <label>
            Your name <input name="name" required placeholder="Full Name" />
          </label>
          <label>
            Email address <input type="email" name="email" required placeholder="you@domain.com" />
          </label>
          <label>
            Phone number <input type="tel" name="phone" placeholder="+91 99546 55661" />
          </label>
          <label>
            Service required{" "}
            <select name="type" required defaultValue="">
              <option value="" disabled>Select interior discipline</option>
              <option>Full Home Turnkey Interior Design</option>
              <option>Living Room & Lounge Styling</option>
              <option>Modular Kitchen & Dining Joinery</option>
              <option>Master Suite & Custom Wardrobes</option>
              <option>Boutique Commercial / Office Interior</option>
              <option>3D Visualization & Space Planning</option>
            </select>
          </label>
          <label>
            Project location <input name="location" placeholder="e.g. Zoo Road / GS Road, Guwahati" />
          </label>
          <label>
            Carpet / Floor area <input name="area" placeholder="e.g. 1,650 sq.ft / 3 BHK" />
          </label>
          <label>
            Approximate budget <input name="budget" placeholder="e.g. ₹12L - ₹35L / Flexible" />
          </label>
          <label>
            Target timeline <input name="timeline" placeholder="e.g. Immediate / Next 2-4 months" />
          </label>
          <label className="form-wide">
            Moodboard / Pinterest link <input type="url" name="reference" placeholder="https://pinterest.com/... (optional)" />
          </label>
          <label className="form-wide">
            Tell us about your dream space{" "}
            <textarea
              name="message"
              required
              rows="5"
              placeholder="Share your home layout, number of rooms, preferred palette (warm minimalist, contemporary luxury, classic wood), modular kitchen needs, and target move-in date..."
            />
          </label>
        </div>
        <button className="form-button" type="submit">
          PREPARE YOUR DESIGN BRIEF <Arrow />
        </button>
      </form>

      {brief && (
        <div className="brief-box">
          <div className="brief-head">
            <h3>Your Generated Design Brief</h3>
            <button type="button" onClick={copyBrief}>
              Copy brief text
            </button>
          </div>
          <pre>{brief}</pre>
          <div className="brief-actions">
            <a
              className="action"
              href={whatsappLink(brief)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send directly via WhatsApp <Arrow />
            </a>
          </div>
          {status && <p className="brief-status">{status}</p>}
        </div>
      )}
    </div>
  );
}
