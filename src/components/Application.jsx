import { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { Button, Eyebrow, Reveal, EASE } from './ui.jsx';
import { niches } from '../content.js';

const endpoint = import.meta.env.VITE_APPLICATION_ENDPOINT;
const initial = {
  name: '', email: '', whatsapp: '', area: '', profile: '', experience: '',
  offer: '', method: '', audience: '', problem: '', idea: '', investment: '', why: '', consent: false,
};
const STAGES = ['Sobre você', 'Seu negócio', 'Oportunidade', 'Alinhamento'];

const stepVariants = {
  enter: dir => ({ opacity: 0, x: dir >= 0 ? 26 : -26 }),
  center: { opacity: 1, x: 0 },
  exit: dir => ({ opacity: 0, x: dir >= 0 ? -26 : 26 }),
};

export default function Application() {
  const [stage, setStage] = useState(0);
  const [dir, setDir] = useState(1);
  const [data, setData] = useState(initial);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const reduce = useReducedMotion();
  const update = (k, v) => setData(p => ({ ...p, [k]: v }));

  const text = (k, label, opts = {}) => (
    <label className="field" key={k}>
      {label}
      {opts.long ? (
        <textarea value={data[k]} onChange={e => update(k, e.target.value)} required={opts.required} rows={3} maxLength={1800} />
      ) : (
        <input type={opts.type || 'text'} value={data[k]} onChange={e => update(k, e.target.value)} required={opts.required} maxLength={300} placeholder={opts.placeholder || ''} />
      )}
    </label>
  );

  const select = (k, label, items, required = true) => (
    <label className="field field-select" key={k}>
      {label}
      <select value={data[k]} onChange={e => update(k, e.target.value)} required={required}>
        <option value="">Selecione</option>
        {items.map(x => (
          <option key={x}>{x}</option>
        ))}
      </select>
      <ChevronDown size={16} aria-hidden="true" />
    </label>
  );

  async function submit(e) {
    e.preventDefault();
    setError('');
    if (stage < 3) {
      setDir(1);
      setStage(s => s + 1);
      return;
    }
    if (!endpoint) {
      setStatus('demo');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source: 'orion-landing', privacyVersion: 'draft-v1' }),
      });
      if (!res.ok) throw new Error('request failed');
      setStatus('success');
      setData(initial);
    } catch {
      setStatus('idle');
      setError('Não conseguimos enviar. Confira sua conexão e tente novamente.');
    }
  }

  const done = status === 'demo' || status === 'success';

  return (
    <section id="candidatura" className="section application-section">
      <div className="shell application-grid">
        <Reveal>
          <Eyebrow>PROGRAMA DE PARCEIROS</Eyebrow>
          <h2>
            Estamos selecionando
            <br />
            <em>nossos próximos parceiros.</em>
          </h2>
          <p className="large-p">
            Buscamos especialistas com conhecimento relevante e vontade de construir um negócio
            tecnológico.
          </p>
          <p>
            Não é sobre quantos seguidores você tem. É sobre o potencial daquilo que você sabe.
          </p>
          <div className="niche-list">
            {niches.map(n => (
              <span key={n}>
                <Check size={15} strokeWidth={2.4} />
                {n}
              </span>
            ))}
          </div>
          <p className="disclaimer">
            Oportunidade de parceria comercial, não vaga de emprego. Sujeita à seleção e à capacidade
            disponível.
          </p>
        </Reveal>

        <Reveal className="application-card" delay={0.08}>
          <div className="application-top">
            <span className="index">CANDIDATURA / {done ? '04' : String(stage + 1).padStart(2, '0')}</span>
            <span className="application-count">{Math.min(stage + 1, 4)}/4</span>
          </div>
          <div className="progress" role="progressbar" aria-valuenow={Math.min(stage + 1, 4)} aria-valuemin={1} aria-valuemax={4} aria-label="Progresso da candidatura">
            <motion.i animate={{ width: `${Math.min(stage + 1, 4) * 25}%` }} transition={{ duration: 0.4, ease: EASE }} />
          </div>

          {done ? (
            <motion.div className="success" role="status" initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <svg className="success-check" viewBox="0 0 64 64" aria-hidden="true">
                <motion.circle
                  cx="32" cy="32" r="29" fill="none" stroke="#8A8EFF" strokeWidth="2"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
                <motion.path
                  d="M20 33.5 28 41 45 24" fill="none" stroke="#F5F4EF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.45, ease: EASE }}
                />
              </svg>
              <h3>{status === 'demo' ? 'Demonstração concluída.' : 'Candidatura enviada.'}</h3>
              <p>
                {status === 'demo'
                  ? 'O envio real ainda não está conectado. Nenhum dado foi transmitido.'
                  : 'Analisaremos seu perfil. Se houver alinhamento, entraremos em contato para uma entrevista.'}
              </p>
              <button className="text-link" onClick={() => { setStage(0); setDir(-1); setStatus('idle'); setData(initial); }}>
                Voltar ao início
              </button>
            </motion.div>
          ) : (
            <form onSubmit={submit}>
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={stage}
                  className="form-stage"
                  custom={dir}
                  variants={reduce ? undefined : stepVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  <h3>{STAGES[stage]}</h3>
                  {stage === 0 && (
                    <>
                      {text('name', 'Nome completo', { required: true })}
                      {text('email', 'E-mail', { required: true, type: 'email' })}
                      {text('whatsapp', 'WhatsApp com DDD', { required: true, type: 'tel' })}
                      {text('profile', 'Instagram, YouTube ou site', { required: true })}
                    </>
                  )}
                  {stage === 1 && (
                    <>
                      {select('area', 'Área de atuação', niches)}
                      {text('experience', 'Tempo de experiência', { required: true })}
                      {text('offer', 'Quais produtos ou serviços oferece?', { long: true, required: true })}
                      {text('method', 'Possui uma metodologia própria?', { long: true })}
                      {text('audience', 'Como você alcança seu público?')}
                    </>
                  )}
                  {stage === 2 && (
                    <>
                      {text('problem', 'Qual problema seu público mais enfrenta?', { long: true, required: true })}
                      {text('idea', 'Já imaginou algum produto tecnológico? (opcional)', { long: true })}
                    </>
                  )}
                  {stage === 3 && (
                    <>
                      {select('investment', 'Disponibilidade inicial de investimento', [
                        'Até R$ 5 mil',
                        'R$ 5 mil a R$ 10 mil',
                        'R$ 10 mil a R$ 20 mil',
                        'Acima de R$ 20 mil',
                        'Preciso entender o projeto',
                      ])}
                      {text('why', 'Por que deseja construir em parceria?', { long: true, required: true })}
                      <label className="consent">
                        <input type="checkbox" checked={data.consent} onChange={e => update('consent', e.target.checked)} required />
                        <span>
                          Estou de acordo com o uso destes dados para avaliar minha candidatura e
                          entrar em contato. <a href="#privacidade">Informações de privacidade.</a>
                        </span>
                      </label>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
              <div className="form-actions">
                {stage > 0 && (
                  <button type="button" className="back" onClick={() => { setDir(-1); setStage(s => s - 1); }}>
                    Voltar
                  </button>
                )}
                <Button type="submit" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Enviando…' : stage === 3 ? 'Enviar candidatura' : 'Continuar'}
                </Button>
              </div>
              {!endpoint && <p className="demo-note">Modo demonstração — os dados não são enviados.</p>}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
