import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Button, Eyebrow, Reveal, Logo } from './ui.jsx';
import RibbonSculpture from './RibbonSculpture.jsx';

export function FinalCta() {
  const reduce = useReducedMotion();
  return (
    <section className="final-cta">
      <div className="shell final-inner">
        <motion.div
          className="final-ribbon"
          aria-hidden="true"
          initial={reduce ? false : { opacity: 0, x: 60, rotate: -6 }}
          whileInView={{ opacity: 1, x: 0, rotate: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1.1, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <RibbonSculpture />
        </motion.div>
        <Reveal>
          <Eyebrow>O FUTURO COMEÇA COM UMA PARCERIA</Eyebrow>
          <h2>
            E se o seu conhecimento fosse o começo de um <em>novo negócio tecnológico?</em>
          </h2>
          <Button href="#candidatura">Candidate-se à parceria</Button>
        </Reveal>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="shell footer">
      <div className="footer-main">
        <Logo />
        <p>
          Sua Software House <b>Parceira.</b>
        </p>
        <a href="#candidatura">
          Programa de parceiros <ArrowUpRight size={15} />
        </a>
        <a href="#privacidade">Privacidade</a>
      </div>
      <details id="privacidade" className="privacy">
        <summary>Informações de privacidade</summary>
        <p>
          Esta versão é demonstrativa quando não há endpoint configurado e não transmite as respostas
          do formulário. Antes da publicação, a Orion Code deverá disponibilizar sua política
          completa, identificação do controlador, contato, finalidades, bases legais, prazos e
          direitos dos titulares. Não publique a captura de dados sem essa revisão.
        </p>
      </details>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Orion Code Tecnologia</span>
        <span>orioncode.tech</span>
      </div>
    </footer>
  );
}
