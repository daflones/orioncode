import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { A, Button, Eyebrow, Reveal, EASE } from './ui.jsx';
import { concepts } from '../content.js';

function ConceptModal({ item, onClose }) {
  const dlg = useRef(null);
  const [closing, setClosing] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    dlg.current?.showModal();
    return () => {
      if (dlg.current?.open) dlg.current.close();
    };
  }, []);

  const requestClose = () => {
    if (reduce) {
      dlg.current?.close();
      onClose();
      return;
    }
    setClosing(true);
  };

  const finishClose = () => {
    dlg.current?.close();
    onClose();
  };

  return (
    <dialog
      ref={dlg}
      className="concept-dialog"
      aria-label={`Conceito ${item.name}`}
      onCancel={e => {
        e.preventDefault();
        requestClose();
      }}
      onClick={e => {
        if (e.target === dlg.current) requestClose();
      }}
    >
      <motion.div
        className="dialog-inner"
        initial={reduce ? false : { opacity: 0, y: 26, scale: 0.97 }}
        animate={closing ? { opacity: 0, y: 18, scale: 0.975 } : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: closing ? 0.22 : 0.42, ease: EASE }}
        onAnimationComplete={() => closing && finishClose()}
      >
        <button className="icon-button dialog-close" aria-label="Fechar conceito" onClick={requestClose}>
          <X size={18} />
        </button>
        <div className="dialog-media" style={{ '--concept': item.color }}>
          <img src={A + `concepts/${item.id}.svg`} alt={`Tela conceitual de ${item.name}`} />
        </div>
        <div className="dialog-copy">
          <Eyebrow>CONCEITO ILUSTRATIVO / {item.category}</Eyebrow>
          <h2>{item.name}</h2>
          <p className="dialog-line">{item.line}</p>
          <p>{item.desc}</p>
          <h3>O que poderia fazer</h3>
          <ul>
            {item.features.map(f => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p>
            <b>Parceiro ideal:</b> {item.audience}
          </p>
          <p>
            <b>Monetização possível:</b> {item.model}
          </p>
          <small>
            Não é um produto lançado nem um caso de sucesso. Escopo e viabilidade dependem de validação.
          </small>
          <Button href="#candidatura" onClick={requestClose}>
            Quero explorar meu potencial
          </Button>
        </div>
      </motion.div>
    </dialog>
  );
}

function ConceptCard({ c, onOpen, index }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className="concept-card"
      style={{ '--concept': c.color }}
      layout={!reduce}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={reduce ? undefined : { opacity: 0, scale: 0.96, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.28), ease: EASE }}
    >
      <button className="concept-image" onClick={() => onOpen(c)} aria-label={`Explorar ${c.name}`}>
        <img loading="lazy" width="800" height="500" src={A + `concepts/${c.id}.svg`} alt={`Interface conceitual ${c.name}`} />
        <span className="concept-sheen" aria-hidden="true" />
        <span className="concept-open" aria-hidden="true">
          <ArrowUpRight size={18} />
        </span>
      </button>
      <div className="concept-content">
        <span className="index">{c.category} / CONCEITO</span>
        <h3>{c.name}</h3>
        <p className="concept-line">{c.line}</p>
        <p className="concept-desc">{c.desc}</p>
        <div className="tags">
          {c.tags.map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <button className="text-link concept-cta" onClick={() => onOpen(c)}>
          Explorar conceito <ArrowRight size={16} />
        </button>
      </div>
    </motion.article>
  );
}

export default function Concepts() {
  const [filter, setFilter] = useState('Todos');
  const [selected, setSelected] = useState(null);
  const categories = ['Todos', ...new Set(concepts.map(c => c.category))];
  const visible = concepts.filter(c => filter === 'Todos' || c.category === filter);

  return (
    <section id="possibilidades" className="section concepts-section">
      <div className="shell">
        <Reveal className="intro-split">
          <div>
            <Eyebrow>LABORATÓRIO DE POSSIBILIDADES</Eyebrow>
            <h2>
              Seu método pode ser
              <br />
              <em>algo que ainda não existe.</em>
            </h2>
          </div>
          <p className="large-p">
            De simuladores por voz a experiências multimodais: imagine produtos que entregam valor de
            uma forma completamente nova.
          </p>
        </Reveal>

        <Reveal className="filter-bar" role="group" aria-label="Filtrar ideias de produtos">
          {categories.map(c => {
            const active = filter === c;
            return (
              <button key={c} aria-pressed={active} className={'filter' + (active ? ' active' : '')} onClick={() => setFilter(c)}>
                {active && <motion.span layoutId="filter-pill" className="filter-pill" transition={{ duration: 0.3, ease: EASE }} />}
                <span className="filter-label">{c}</span>
              </button>
            );
          })}
        </Reveal>

        <motion.div className="concept-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((c, i) => (
              <ConceptCard key={c.id} c={c} index={i} onOpen={setSelected} />
            ))}
          </AnimatePresence>
        </motion.div>

        <p className="disclaimer">
          Projetos ilustrativos criados para demonstrar possibilidades. Não representam produtos
          lançados ou resultados comprovados.
        </p>
        <Reveal className="concept-outro">
          <h3>E se o próximo conceito fosse o seu?</h3>
          <Button href="#candidatura" secondary>
            Descubra seu potencial
          </Button>
        </Reveal>
      </div>
      {selected && <ConceptModal item={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
