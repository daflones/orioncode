import { useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Button, Eyebrow, EASE } from './ui.jsx';
import RibbonSculpture from './RibbonSculpture.jsx';
import { disciplines } from '../content.js';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};
const itemBig = {
  hidden: { opacity: 0, y: 46, scale: 0.985 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1, ease: EASE } },
};

function HeroArt() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  // fonte suavizada única; cada camada aplica uma profundidade
  const sx = useSpring(mx, { stiffness: 42, damping: 17, mass: 0.9 });
  const sy = useSpring(my, { stiffness: 42, damping: 17, mass: 0.9 });
  const ribX = useTransform(sx, v => v * 12);
  const ribY = useTransform(sy, v => v * 9);
  const orbX = useTransform(sx, v => v * -7);
  const orbY = useTransform(sy, v => v * -5);
  const tagX = useTransform(sx, v => v * 22);
  const tagY = useTransform(sy, v => v * 14);
  const capX = useTransform(sx, v => v * 6);

  const onMove = useCallback(
    e => {
      if (reduce || !window.matchMedia('(pointer: fine)').matches) return;
      const r = e.currentTarget.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    },
    [mx, my, reduce]
  );
  const onLeave = useCallback(() => {
    mx.set(0);
    my.set(0);
  }, [mx, my]);

  return (
    <motion.div
      className="hero-art"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.94, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.15, delay: 0.3, ease: EASE }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <motion.div className="orbits" style={{ x: orbX, y: orbY }}>
        <div className="orbit orbit-1" />
        <div className="orbit orbit-2" />
        <div className="orbit orbit-3" />
        <div className="orbit-spin spin-a">
          <span className="spin-inner">
            <i />
          </span>
        </div>
        <div className="orbit-spin spin-b">
          <span className="spin-inner">
            <i />
          </span>
        </div>
      </motion.div>

      <motion.div className="ribbon-stage" style={{ x: ribX, y: ribY }}>
        <div className="ribbon-float">
          <RibbonSculpture className="ribbon" />
        </div>
      </motion.div>

      <motion.div className="art-tag art-tag-top" style={{ x: tagX, y: tagY }}>
        <span className="tag-inner">
          <span className="tag-dot" /> EXPERTISE <span>01</span>
        </span>
      </motion.div>
      <motion.div className="art-tag art-tag-bottom" style={{ x: tagX, y: tagY }}>
        <span className="tag-inner">
          <span className="tag-dot" /> TECHNOLOGY <span>02</span>
        </span>
      </motion.div>

      <motion.div className="art-caption" style={{ x: capX }}>
        <span>ORION / 001</span>
        <span>BUILD TOGETHER</span>
      </motion.div>
    </motion.div>
  );
}

function DisciplineMarquee() {
  const row = (
    <>
      {disciplines.map(d => (
        <span className="marquee-item" key={d}>
          {d}
          <i aria-hidden="true" />
        </span>
      ))}
    </>
  );
  return (
    <div className="marquee" aria-label="Disciplinas da Orion Code">
      <div className="marquee-track">
        <div className="marquee-set">{row}</div>
        <div className="marquee-set" aria-hidden="true">
          {row}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-grid shell">
        <motion.div className="hero-copy" variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <Eyebrow>SEU CONHECIMENTO. NOSSA TECNOLOGIA.</Eyebrow>
          </motion.div>
          <h1>
            <motion.span variants={item} className="h-top">
              Sua Software House
            </motion.span>
            <motion.strong variants={itemBig} className="h-main">
              Parceira<span className="period">.</span>
            </motion.strong>
          </h1>
          <motion.p variants={item} className="hero-lead">
            Transformamos o conhecimento de especialistas em aplicativos, plataformas e novos negócios
            digitais com inteligência artificial.
          </motion.p>
          <motion.p variants={item} className="hero-signature">
            Não desenvolvemos apenas para você.
            <br />
            <b>Desenvolvemos com você.</b>
          </motion.p>
          <motion.div variants={item} className="actions">
            <Button href="#candidatura">Candidate-se à parceria</Button>
            <a className="text-link" href="#parceria">
              Conheça nosso modelo <ArrowRight size={16} />
            </a>
          </motion.div>
          <motion.small variants={item} className="hero-note">
            Parcerias comerciais selecionadas por perfil e viabilidade.
          </motion.small>
        </motion.div>
        <HeroArt />
      </div>
      <div className="hero-foot">
        <DisciplineMarquee />
      </div>
    </section>
  );
}
