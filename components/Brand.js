import Link from "next/link";

export default function Brand({ footer = false }) {
  return (
    <Link
      href="/"
      className={`brand ${footer ? "footer-brand" : ""}`}
      aria-label="Rishika Interior home"
    >
      <img
        src="/images/rishika-logo.png"
        alt="Rishika Interior logo"
        className="brand-logo"
      />
      <span className="brand-text">
        <strong>Rishika</strong>
        <small>INTERIOR</small>
      </span>
    </Link>
  );
}
