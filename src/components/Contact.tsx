import { profile } from "@/data/profile";
import { TechIcon } from "./icons";

function iconForLink(label: string) {
  if (label === "GITHUB") return "GitHub";
  if (label === "CURRENT SITE") return "ExternalLink";
  return "Mail";
}

export function Contact() {
  const { contact, footer } = profile;
  return (
    <section id="contact" data-layer="RESURFACE">
      <p className="layer-eyebrow">RESURFACE</p>
      <h2 className="contact-title">{contact.title}</h2>
      <div className="contact-links">
        {contact.links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noopener noreferrer" : undefined}
          >
            <TechIcon name={iconForLink(link.label)} className="link-icon" />
            {link.label}
            <span className="fn">{String(contact.links.indexOf(link) + 1).padStart(2, "0")}</span>
            {link.note && <em style={{ color: "var(--muted-700)" }}> {link.note}</em>}
          </a>
        ))}
      </div>
      <footer>
        <span className="fver">
          {footer.version} — LAST DEPLOYED {new Date().getFullYear()}.
          {String(new Date().getMonth() + 1).padStart(2, "0")}
        </span>
        <span>{profile.logo} — {footer.location}</span>
      </footer>
    </section>
  );
}
