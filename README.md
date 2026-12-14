# Orion Code Tecnologia — site institucional

**Domínio:** orioncode.tech · **Posicionamento:** Sua Software House Parceira.

Landing page em **React 19 + Vite 6**, com identidade visual própria, animações via **motion/react** (MIT) e ícones **lucide-react** (ISC). Todos os assets são locais e autorais (SVG/PNG em `public/assets/`).

## Executar

```bash
npm install
npm run dev        # desenvolvimento (vite)
npm run build      # build de produção em dist/
npm run preview    # servir o build localmente
```

Requer Node 20.19+ (testado em Node 22 LTS). O formulário opera em **modo demonstração** (não transmite dados) enquanto `VITE_APPLICATION_ENDPOINT` estiver vazio — ver `.env.example`.

## Estrutura

```
src/
  App.jsx                  composição da página
  content.js               fonte única: conceitos, etapas, FAQ, nichos, disciplinas
  styles.css               design system completo (tokens, seções, responsivo, reduced-motion)
  components/
    ui.jsx                 Logo, Button, Eyebrow, Reveal (wrapper motion)
    Header.jsx             nav sticky, progresso de scroll, scroll-spy, menu mobile
    Hero.jsx               hero em camadas, parallax de cursor, órbitas, marquee
    RibbonSculpture.jsx    escultura de fita SVG proprietária (extrusão, luz, oclusão)
    Partnership.jsx        cards especialista × Orion + join-mark animado
    Concepts.jsx           vitrine filtrável + modal <dialog> animado
    Benefits.jsx           grid de benefícios
    Process.jsx            timeline com spine de progresso por scroll
    Application.jsx        candidatura em 4 etapas, validação, demo/endpoint
    Faq.jsx                acordeão animado
    Footer.jsx             CTA final com fita em escala + rodapé
tools/
  shots.mjs                capturas de QA via puppeteer-core (dev only)
  og.mjs / og.html         gerador da imagem social og-image.png
```

## Deploy (Docker / EasyPanel)

`Dockerfile` multi-stage: `node:22-alpine` gera o `dist/` e `nginx` serve com gzip e cache (assets de build com hash em `/static/` recebem cache imutável; imagens de `public/assets/` ficam em `/assets/` com cache de 30 dias). No EasyPanel, crie um app a partir do repositório usando **Dockerfile** como método de build — a porta exposta é a **80**.

Para sair do modo demonstração do formulário, defina `VITE_APPLICATION_ENDPOINT` como variável de ambiente **de build** antes do deploy (ela é embutida no bundle em tempo de compilação).

## Direção de arte aplicada

- Hero imersiva: copy à esquerda, escultura de fita com extrusão/reflexo à direita, "Parceira." em escala monumental com brilho sutil, órbitas de baixa opacidade, marcadores conectados, parallax discreto (pointer fino, desligado em reduced-motion).
- Microanimação de junção das duas fitas na seção de parceria.
- Vitrine com pílula de filtro animada (layoutId), reflow suave e modal nativo `<dialog>` com entrada/saída animadas e fechamento por Escape/backdrop.
- Processo em timeline com linha que preenche conforme o scroll e nós que acendem.
- Candidatura com transições entre etapas (sem perda de dados ao voltar) e sucesso animado.
- FAQ com expansão animada de altura.
- `prefers-reduced-motion` respeitado em CSS e nas animações JS.

## QA local

`node tools/shots.mjs <nome> <largura> <altura> [full|sections|hero]` gera capturas em `.shots/` usando o Chrome local via `puppeteer-core` (devDependency; seus avisos de `npm audit` são de dependências transitivas usadas só para QA, não chegam ao bundle de produção). `node tools/og.mjs` regenera `public/assets/brand/og-image.png`.

## Antes de publicar

Seguir `docs/QA-E-PUBLICACAO.md`: endpoint real, política de privacidade, identificação jurídica, antispam, domínio e HTTPS. A marca, a paleta e os mockups conceituais aguardam aprovação final.
