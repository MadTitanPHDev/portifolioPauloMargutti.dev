import { useEffect, useRef } from "react";
import { WHATSAPP_LINKS } from "../data/site";
import { useReveal } from "../hooks/useReveal";

export function Hero() {
  const revealRef = useReveal();
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafId = useRef(0);

  useEffect(() => {
    const hero = heroRef.current;
    const bg = bgRef.current;
    if (!hero || !bg) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) return;

    const setVars = (x, y) => {
      bg.style.setProperty("--parallax-x", `${x.toFixed(3)}`);
      bg.style.setProperty("--parallax-y", `${y.toFixed(3)}`);
    };

    const animate = () => {
      current.current.x += (target.current.x - current.current.x) * 0.08;
      current.current.y += (target.current.y - current.current.y) * 0.08;
      setVars(current.current.x, current.current.y);
      rafId.current = requestAnimationFrame(animate);
    };

    const onPointerMove = (event) => {
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      target.current.x = Math.max(-1, Math.min(1, x));
      target.current.y = Math.max(-1, Math.min(1, y));
    };

    const onPointerLeave = () => {
      target.current.x = 0;
      target.current.y = 0;
    };

    const onScroll = () => {
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(
        -1,
        Math.min(1, -rect.top / Math.max(rect.height, 1))
      );
      bg.style.setProperty("--scroll-y", progress.toFixed(3));
    };

    hero.addEventListener("pointermove", onPointerMove, { passive: true });
    hero.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    rafId.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId.current);
      hero.removeEventListener("pointermove", onPointerMove);
      hero.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      className="hero"
      id="top"
      aria-labelledby="hero-title"
      ref={heroRef}
    >
      <div className="hero-bg" aria-hidden="true" ref={bgRef}>
        <div className="hero-mesh" />
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-orb hero-orb--a" />
        <div className="hero-orb hero-orb--b" />
        <div className="hero-orb hero-orb--c" />
      </div>

      <div className="hero-content reveal" ref={revealRef}>
        <p className="brand-signal">PauloMargutti.dev</p>
        <h1 id="hero-title">Sites que vendem. Experiências que performam.</h1>
        <p className="hero-sub">
          Landing pages e aplicações web rápidas, responsivas e otimizadas para
          SEO — feitas para atrair clientes e gerar contato.
        </p>
        <div className="hero-actions">
          <a href="#projects" className="btn primary">
            Ver projetos
          </a>
          <a
            href={WHATSAPP_LINKS.project}
            className="btn ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            Falar no WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
