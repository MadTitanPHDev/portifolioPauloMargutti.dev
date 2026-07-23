import { STACK } from "../data/site";
import { useReveal } from "../hooks/useReveal";

export function About() {
  const headerRef = useReveal();
  const copyRef = useReveal();
  const panelRef = useReveal();

  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="section-inner">
        <header className="section-header reveal" ref={headerRef}>
          <p className="eyebrow">Sobre</p>
          <h2 id="about-title">Código limpo, foco em resultado</h2>
          <p className="section-lead">
            Transformo ideias em produtos digitais claros, rápidos e prontos
            para o mercado.
          </p>
        </header>

        <div className="about-grid">
          <div className="about-copy reveal" ref={copyRef}>
            <p>
              Sou desenvolvedor web com foco em experiências digitais que
              comunicam bem e convertem. Trabalho com front-end e back-end para
              entregar sites institucionais, landing pages e aplicações modernas
              — sempre responsivas, acessíveis e pensadas para performance e
              SEO.
            </p>
            <p>
              Já entreguei projetos para profissionais de saúde, bem-estar,
              segurança do trabalho e advocacia, unindo visual profissional,
              estrutura clara e chamadas para ação que realmente geram contato.
            </p>
          </div>

          <aside
            className="about-panel reveal"
            ref={panelRef}
            aria-label="Stack principal"
          >
            <h3>Stack principal</h3>
            <ul className="tags">
              {STACK.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
