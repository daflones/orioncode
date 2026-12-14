import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Layers, Sparkles, Crosshair } from 'lucide-react';
import { Eyebrow, Reveal, EASE } from './ui.jsx';
import { PATH_TOP, PATH_BOTTOM } from './RibbonSculpture.jsx';

function JoinMark() {
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, 'j');
  const spring = { type: 'spring', stiffness: 60, damping: 16, delay: 0.25 };
  return (
    <div className="join-mark" aria-hidden="true">
      <div className="join-glow" />
      <svg viewBox="-8 -8 212 156" className="join-svg">
        <defs>
          <linearGradient id={`${uid}-t`} x1="0" y1="1" x2="1" y2="0">
            <stop stopColor="#C9BBFF" />
            <stop offset=".46" stopColor="#6A5BFF" />
            <stop offset=".78" stopColor="#2838EE" />
            <stop offset="1" stopColor="#5379FF" />
          </linearGradient>
          <linearGradient id={`${uid}-b`} x1="1" y1="0" x2="0" y2="1">
            <stop stopColor="#151746" />
            <stop offset=".38" stopColor="#3235BD" />
            <stop offset=".72" stopColor="#4F5BFF" />
            <stop offset="1" stopColor="#2723C4" />
          </linearGradient>
        </defs>
        <motion.path
          d={PATH_TOP}
          fill={`url(#${uid}-t)`}
          initial={reduce ? false : { x: -26, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-90px' }}
          transition={spring}
        />
        <motion.path
          d={PATH_BOTTOM}
          fill={`url(#${uid}-b)`}
          initial={reduce ? false : { x: 26, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true, margin: '-90px' }}
          transition={{ ...spring, delay: 0.34 }}
        />
        <motion.circle
          cx="98"
          cy="70"
          r="66"
          fill="none"
          stroke="#A8ABFF"
          strokeWidth="1"
          initial={reduce ? false : { scale: 0.7, opacity: 0 }}
          whileInView={{ scale: [0.7, 1.05, 1], opacity: [0, 0.7, 0] }}
          viewport={{ once: true, margin: '-90px' }}
          transition={{ duration: 1.4, delay: 0.9, ease: 'easeOut' }}
          style={{ transformOrigin: '98px 70px' }}
        />
      </svg>
    </div>
  );
}

const expert = ['Método e experiência', 'Autoridade e visão de mercado', 'Público ou carteira de clientes', 'Distribuição comercial'];
const orion = ['Estratégia e design de produto', 'Engenharia e inteligência artificial', 'Infraestrutura e integrações', 'Evolução tecnológica contínua'];

function PartnerCard({ index, icon, title, lead, items, accent = false, delay }) {
  return (
    <Reveal className={'partner-card' + (accent ? ' partner-tech' : '')} delay={delay}>
      <div className="partner-head">
        <span className="index">{index}</span>
        <span className="partner-icon">{icon}</span>
      </div>
      <h3>{title}</h3>
      <p className="partner-lead">{lead}</p>
      <ul>
        {items.map(x => (
          <li key={x}>
            <Check size={16} strokeWidth={2.4} />
            {x}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function Partnership() {
  return (
    <section className="section shell" id="parceria">
      <Reveal className="intro-split">
        <div>
          <Eyebrow>UMA NOVA FORMA DE CONSTRUIR</Eyebrow>
          <h2>
            O conhecimento você já tem.
            <br />
            <em>Nós construímos a tecnologia.</em>
          </h2>
        </div>
        <div>
          <p className="large-p">
            Sua experiência pode se tornar um produto que aplica seu método, resolve problemas do seu
            público e cria novas possibilidades de receita.
          </p>
          <p>Mais do que desenvolver software, identificamos oportunidades e construímos negócios tecnológicos ao seu lado.</p>
        </div>
      </Reveal>

      <div className="partner-grid">
        <motion.div
          className="join-line"
          aria-hidden="true"
          initial={false}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-90px' }}
          style={{ scaleX: 0, opacity: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
        />
        <PartnerCard
          index="01 / ESPECIALISTA"
          icon={<Crosshair size={30} strokeWidth={1.6} />}
          title="Sua expertise."
          lead="O que torna seu conhecimento único."
          items={expert}
        />
        <JoinMark />
        <PartnerCard
          index="02 / ORION CODE"
          icon={<Layers size={30} strokeWidth={1.6} />}
          title="Nossa tecnologia."
          lead="O que transforma sua visão em realidade."
          items={orion}
          accent
          delay={0.08}
        />
      </div>

      <Reveal className="partner-end" delay={0.1}>
        <Sparkles size={18} />
        <b>Duas especialidades. Um negócio construído juntos.</b>
      </Reveal>
    </section>
  );
}
