import { WHATSAPP_DISPLAY, WHATSAPP_LINKS } from "../data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <strong>PauloMargutti.dev</strong>
          <p>
            Desenvolvimento web com foco em performance, SEO e conversão.
          </p>
        </div>

        <nav className="footer-nav" aria-label="Rodapé">
          <a href="#about">Sobre</a>
          <a href="#projects">Projetos</a>
          <a href="#contact">Contato</a>
        </nav>

        <div className="footer-contact">
          <a
            href={WHATSAPP_LINKS.footer}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
      <p className="footer-copy">
        © {year} Paulo Margutti — Todos os direitos reservados
      </p>
    </footer>
  );
}
