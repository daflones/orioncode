# Identidade visual — proposta de trabalho

Referência: `public/assets/brand/brand-reference.png` (prancha original). O SVG foi redesenhado a partir da ideia de duas fitas complementares, sem vetorização exata da imagem. Logo, cores e fontes aguardam aprovação final.

| Token | HEX | Uso |
|---|---|---|
| Obsidian | #0B0D16 | Fundo principal |
| Graphite | #1E2230 | Cards, planos secundários |
| Orion Blue | #4F5BFF | Luz e destaque |
| Iris | #8A8EFF | Palavra Parceira e detalhes |
| Ivory | #F5F4EF | Texto e base clara |
| Muted | #A8ABBA | Texto secundário |

Na implementação, use superfícies escuras mais próximas do fundo para dar profundidade. Marfim deve substituir o branco puro como base editorial. Gradientes são derivados de Blue e Iris, não um arco-íris. A cor de cada produto conceitual é independente da marca institucional.

**Tipografia**: Manrope 400–800 para títulos, Inter 400–700 para corpo e interface. Use fallback Arial/sans-serif. Fontes externas carregadas por CSS na base; para produção, avaliar auto-hospedagem conforme licenças. Logo SVG usa texto com fallback: para o lockup definitivo, converter a tipografia aprovada em curvas no editor vetorial.

**Logo**: duas fitas que criam uma unidade visual; vazio interno intencional; evitar esticar, modificar cores livremente, aplicar sombras exageradas, utilizar sobre fundos sem contraste. Reserve ao redor uma margem mínima de cerca de 20% da altura do símbolo. Símbolo isolado para favicon. O wordmark usa Orion Code + Tecnologia. A palavra Parceira é assinatura de comunicação, não parte obrigatória do logo.

**Movimento**: lento e sofisticado para esculturas, rápido e discreto para controles. Fita em flutuação contínua, órbitas quase imperceptíveis, transições de 180–350 ms para interações, entrada editorial de até 700 ms. Respeitar preferências de movimento reduzido e desempenho.

**Composição**: grid desktop de 12 colunas, áreas de respiro, títulos editoriais e contraste de escalas. Cards de produto devem mostrar UI de verdade em vez de apenas ícones. Texturas e imagens de fundo criadas localmente em SVG; não usar fotos genéricas de escritórios.
