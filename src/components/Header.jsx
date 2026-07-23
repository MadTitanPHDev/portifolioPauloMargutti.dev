import { useEffect, useState } from "react";
import { WHATSAPP_LINKS } from "../data/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const onClickOutside = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest(".nav") || target.closest(".burger")) return;
      setMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClickOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClickOutside);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header${scrolled ? " is-scrolled" : ""}`}>
      <div className="header-inner">
        <a className="logo" href="#top" aria-label="Paulo Margutti — início">
          <span className="logo-mark" aria-hidden="true" />
          PauloMargutti<span className="logo-dot">.dev</span>
        </a>

        <nav
          className={`nav${menuOpen ? " is-open" : ""}`}
          id="nav"
          aria-label="Principal"
        >
          <a href="#about" onClick={closeMenu}>
            Sobre
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projetos
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contato
          </a>
          <a
            className="nav-cta"
            href={WHATSAPP_LINKS.project}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
          >
            WhatsApp
          </a>
        </nav>

        <button
          className="burger"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
