import { PHONE_HREF, WHATSAPP_DISPLAY, WHATSAPP_LINKS } from "../data/site";
import { useReveal } from "../hooks/useReveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Contact() {
  const panelRef = useReveal();

  return (
    <section
      className="section contact"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="section-inner contact-panel reveal" ref={panelRef}>
        <header className="section-header">
          <p className="eyebrow">Contato</p>
          <h2 id="contact-title">Vamos construir o seu próximo site</h2>
          <p className="section-lead">
            Me conte sobre o projeto no WhatsApp. Respondo rápido e sem
            burocracia.
          </p>
        </header>

        <div className="contact-actions">
          <a
            className="btn primary btn-lg"
            href={WHATSAPP_LINKS.project}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={20} />
            Chamar no WhatsApp
          </a>
          <a className="contact-phone" href={PHONE_HREF}>
            {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
