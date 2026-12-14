import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Eyebrow, Reveal, EASE } from './ui.jsx';
import { steps } from '../content.js';

function StepNode({ n, title, desc, side }) {
  const reduce = useReducedMotion();
  return (
    <Reveal className={'step step-' + side}>
      <motion.span
        className="step-node"
        aria-hidden="true"
        initial={reduce ? false : { backgroundColor: '#0b0d16', borderColor: '#3a3f66', boxShadow: '0 0 0 6px #4f5bff00' }}
        whileInView={{ backgroundColor: '#4f5bff', borderColor: '#8a8eff', boxShadow: '0 0 0 6px #4f5bff1c, 0 0 18px #4f5bff88' }}
        viewport={{ once: true, margin: '-32% 0px -32% 0px' }}
        transition={{ duration: 0.45 }}
      />
      <span className="step-num">{n}</span>
      <h3>{title}</h3>
      <p>{desc}</p>
    </Reveal>
  );
}

export default function Process() {
  const rail = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: rail,
    offset: ['start 62%', 'end 55%'],
  });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.5 });

  return (
    <section id="processo" className="section process-section">
      <div className="shell">
        <Reveal className="intro-split">
          <div>
            <Eyebrow>DA IDEIA AO LANÇAMENTO</Eyebrow>
            <h2>
              Construímos juntos.
              <br />
              <em>Em cada etapa.</em>
            </h2>
          </div>
          <p className="large-p">
            Você não precisa entender de programação. Nosso trabalho é traduzir sua expertise em um
            produto real, com clareza de responsabilidades e objetivos.
          </p>
        </Reveal>

        <div className="steps-rail" ref={rail}>
          <div className="rail-line" aria-hidden="true">
            <motion.div className="rail-fill" style={reduce ? { height: '100%' } : { scaleY: fill }} />
          </div>
          {steps.map(([n, t, d], i) => (
            <StepNode key={n} n={n} title={t} desc={d} side={i % 2 === 0 ? 'l' : 'r'} />
          ))}
        </div>

        <Reveal className="two-paths">
          <div className="path path-direct">
            <Eyebrow>CONVITE DIRETO</Eyebrow>
            <h3>Recebeu um projeto nosso?</h3>
            <p>
              Na prospecção ativa, estudamos seu trabalho antes do contato. Você recebe uma proposta
              de produto exclusiva, com telas conceituais, e pode agendar uma conversa para avaliarmos
              a parceria.
            </p>
          </div>
          <div className="path path-program">
            <Eyebrow>PROGRAMA DE PARCEIROS</Eyebrow>
            <h3>Quer construir com a Orion?</h3>
            <p>
              Candidate-se. Avaliamos seu perfil e, se houver alinhamento, convidamos você para uma
              entrevista estratégica antes de conceber o projeto.
            </p>
            <a href="#candidatura" className="text-link">
              Iniciar candidatura <ArrowRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
