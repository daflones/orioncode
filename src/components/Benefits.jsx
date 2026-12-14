import { Globe, Layers, Sparkles, TrendingUp } from 'lucide-react';
import { Eyebrow, Reveal } from './ui.jsx';

const ITEMS = [
  [TrendingUp, 'Novas receitas', 'Explore assinaturas, licenças e créditos.'],
  [Globe, 'Mais alcance', 'Entregue valor a mais pessoas.'],
  [Layers, 'Identidade própria', 'Construa um produto alinhado ao seu posicionamento.'],
  [Sparkles, 'Inteligência aplicada', 'Sistemas que analisam, criam e executam tarefas.'],
];

export default function Benefits() {
  return (
    <section className="section shell benefits-section">
      <Reveal className="intro-split">
        <div>
          <Eyebrow>O PRÓXIMO PASSO DO SEU NEGÓCIO</Eyebrow>
          <h2>
            Construa além
            <br />
            <em>das horas do seu dia.</em>
          </h2>
        </div>
        <p className="large-p">
          Seu conhecimento não precisa depender exclusivamente do seu tempo. Um produto tecnológico
          pode ampliar o alcance do que você faz e complementar o seu negócio.
        </p>
      </Reveal>
      <div className="benefit-grid">
        {ITEMS.map(([Icon, t, d], i) => (
          <Reveal key={t} className="benefit" delay={i * 0.07}>
            <span className="benefit-icon">
              <Icon size={26} strokeWidth={1.6} />
            </span>
            <span className="benefit-num" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3>{t}</h3>
            <p>{d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
