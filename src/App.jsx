import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Pular para o conteúdo
      </a>

      <Header />

      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  );
}
