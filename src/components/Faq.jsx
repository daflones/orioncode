import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import { Eyebrow, Reveal, EASE } from './ui.jsx';
import { faqs } from '../content.js';

export default function Faq() {
  const [open, setOpen] = useState(() => new Set());
  const reduce = useReducedMotion();

  const toggle = i =>
    setOpen(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  return (
    <section id="faq" className="section shell faq-grid">
      <Reveal>
        <Eyebrow>TRANSPARÊNCIA DESDE O INÍCIO</Eyebrow>
        <h2>
          Parceria de verdade.
          <br />
          <em>Sem letras miúdas.</em>
        </h2>
        <p>
          O modelo pode combinar investimento em implantação e desenvolvimento com participação na
          receita. Cada projeto terá condições negociadas individualmente, com responsabilidades
          definidas em contrato.
        </p>
      </Reveal>
      <Reveal className="faq-list" delay={0.08}>
        {faqs.map(([q, a], i) => {
          const isOpen = open.has(i);
          return (
            <div className={'faq-item' + (isOpen ? ' open' : '')} key={q}>
              <button
                className="faq-q"
                aria-expanded={isOpen}
                aria-controls={`faq-a-${i}`}
                id={`faq-q-${i}`}
                onClick={() => toggle(i)}
              >
                {q}
                <Plus size={18} aria-hidden="true" />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-a-${i}`}
                    role="region"
                    aria-labelledby={`faq-q-${i}`}
                    className="faq-a"
                    initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
                    exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: EASE }}
                  >
                    <p>{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
