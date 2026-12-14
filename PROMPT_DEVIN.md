# SUPER PROMPT — IMPLEMENTAÇÃO ORION CODE TECNOLOGIA

## 1. Missão

Atue como engenheiro front-end sênior, designer de produto, diretor de arte, especialista em motion para web e conversão. Construa a presença institucional de **Orion Code Tecnologia**, domínio **orioncode.tech**, usando a base React + Vite fornecida neste ZIP. Não recomece aleatoriamente: leia todos os arquivos, execute o projeto, inspecione o design e refine o que existe. O resultado deve parecer uma empresa internacional premium de tecnologia, com identidade própria, e não uma landing page genérica de SaaS ou agência.

A prioridade absoluta da mensagem é **Software House Parceira**, com a palavra **Parceira** visualmente dominante. Somos uma software house que opera como venture studio: concebemos e desenvolvemos produtos digitais com especialistas e podemos participar da receita, com taxa de implantação e termos negociados individualmente. Não vendemos apenas horas de programação. O especialista entra com expertise, método, experiência e distribuição; a Orion entra com estratégia, produto, design, engenharia, IA e infraestrutura. IA deve gerar valor concreto, não ser apenas um chatbot acoplado.

Existem dois canais: (1) prospecção ativa: a Orion estuda o especialista e prepara projeto personalizado, telas e proposta conceitual **antes** da primeira abordagem; (2) seleção receptiva: o candidato se inscreve para uma vaga de parceria comercial, passa por avaliação e entrevista; depois, se qualificado, recebe uma proposta. Não são vagas de emprego. Não prometa aprovação, faturamento, investimento garantido ou número artificial de vagas.

## 2. Primeira etapa: inspeção e preservação

- Leia README, docs, copy, código e assets. Use a prancha `public/assets/brand/brand-reference.png` como referência visual, não como imagem inteira da página. A reconstrução SVG é uma proposta fiel aproximada, não identidade final homologada. Não altere símbolo/paleta sem apresentar comparação e justificativa.
- Rode `npm install`, `npm run dev`, `npm run build`. Corrija incompatibilidades de dependências e gere lockfile. Capture screenshots da primeira versão em desktop e mobile antes de modificar.
- Trabalhe com React, Vite, componentes funcionais, CSS modular ou Tailwind caso traga benefício concreto. Separe componentes grandes de App.jsx de forma coerente. Não adicione Next.js, framework diferente nem refaça o projeto sem necessidade.
- Preserve todas as funcionalidades existentes: menu, filtros, modais, formulário, FAQ, CTAs, validação, modo demonstrativo, responsividade e acessibilidade.

## 3. Direção de arte e UI

O conceito central é a união de duas forças. Use a marca em fita interligada, planos de luz, padrões derivados da geometria, azul índigo, iris, grafite e marfim. Priorize tipografia editorial com Manrope e Inter. Não use robôs, cérebros, circuitos genéricos, foguetes, estrelas decorativas em excesso, estética gamer ou excesso de glassmorphism.

A hero deve ser imersiva, com contraste forte: copy na esquerda, escultura orbital de fita na direita, palavra Parceira em escala monumental. A fita precisa parecer um objeto visual intencional, não um elemento solto ou um GIF de banco. Use a geometria vetorial existente como ponto de partida. Se utilizar WebGL/Three.js, crie uma fita de verdade com iluminação difusa, material acetinado e câmera lenta; mantenha a alternativa vetorial funcional, especialmente em dispositivos de baixo desempenho. Não bloqueie o conteúdo esperando canvas carregar. Nunca coloque textura por cima de textos de modo a reduzir leitura.

Explore bibliotecas e componentes gratuitos, por exemplo Motion (motion/react), React Bits, Magic UI, shadcn/ui, Lucide e Radix, somente se licença e compatibilidade atuais forem verificadas e a inclusão agregar valor. Não transforme o site num mosaico de componentes copiados. A geometria, tipografia, ritmo, contraste, estados de interação e acabamentos devem seguir uma linguagem única. Priorize componentes próprios usando o código fornecido. Não dependa de URLs externas de imagens nem use placeholders genéricos. Use assets locais e mantenha SVGs editáveis.

### Animações exigidas

- Hero: entrada por camadas, texto legível desde cedo, deslocamento sutil da fita, parallax muito leve com cursor opcional em desktop, órbitas de baixa opacidade, marcadores de expertise e tecnologia conectados à composição.
- Scroll: revelação por seção e cartões com stagger curto; não esconda conteúdos importantes por longos períodos. Com JavaScript desativado, exiba um fallback ou mensagem apropriada.
- Parceria: uma microanimação que mostra duas partes se conectando, inspirada no símbolo da Orion; use a geometria proprietária e não um aperto de mãos.
- Vitrine: transições entre filtros, zoom localizado na prévia, abertura de modal fluida, cartões com feedback suave de hover e teclado. Cada conceito possui identidade própria e o conjunto mantém coerência.
- Processo: sequência visual com conexão entre as etapas e indicador de avanço conforme scroll, sem bloquear navegação.
- Candidatura: transições curtas entre passos, progresso real, validações acessíveis, sem perda de dados ao voltar.
- CTA final: fita em grande escala, movimento discreto e contraste suficiente. Respeite prefers-reduced-motion sem controles intrusivos.

## 4. Copy e ordem da landing

Mantenha a narrativa fornecida em App.jsx e content.js. Refinamentos de microcopy são bem-vindos, mas não mude o posicionamento. Use os textos de docs/COPY-E-FUNIL.md como fonte de verdade.

Ordem: header → hero → transformação do conhecimento/benefícios da parceria → diferença especialista x Orion → vitrine de ideias → benefícios → como funciona e dois caminhos de aquisição → programa de parceiros/candidatura → transparência e FAQ → CTA final → rodapé. Um CTA consistente deve levar à candidatura; o convite privado de prospecção pode usar outro CTA específico de reunião, em etapa posterior.

O site não deve parecer um portfólio de serviços tradicionais. Vitrine de conceitos é um laboratório de possibilidades. As oito ideias iniciais devem ser preservadas até revisão conjunta; são hipóteses, e a empresa vai ampliar o repertório criativo posteriormente. Não diga que são clientes, produtos lançados ou faturamentos reais. Os mockups incluídos são SVGs autorais com dados fictícios. Refine essas telas e, se for necessário, acrescente versões mobile e demonstrações interativas que façam sentido para cada produto. Não reutilize a mesma interface genérica em todos os cards.

## 5. Funcionalidades e arquitetura

**Prioridade P0 (entrega inicial):** site responsivo pronto para revisão, componentes animados, acessibilidade, SEO básico, formulário demonstrativo validado e sem transmissão sem endpoint. Estruture uma fonte única de dados para conceitos, FAQs e vagas. Não declare vagas abertas sem configuração de capacidade. No mobile, teste 320, 375, 390, 430 e 768 px; desktop 1024, 1440 e 1920. Verifique quebra de texto, overflow, modais, sticky header e foco de teclado.

**P1 (somente quando o backend e requisitos forem aprovados):** API de candidaturas com validação de servidor, antispam, rate limiting, proteção de dados, armazenamento seguro, notificação interna, política de privacidade real. Endpoint HTTPS via `VITE_APPLICATION_ENDPOINT`; campos não devem vazar em logs, analytics ou URL. Exibir sucesso somente após resposta válida. Separar ambiente de testes do real. Eventos de analytics sem PII, sujeitos à gestão de consentimento aplicável.

**P2 (evolução):** admin autenticado para candidatos, status (recebida, em análise, pré-qualificada, entrevista convidada, entrevista realizada, viabilidade, proposta, aprovada, não selecionada), vagas com capacidade real, registro de critérios, agenda e gestão de projetos de prospecção. Criar páginas privadas de apresentação em `/projeto/:token` com acesso restrito e revogável, contendo estudo, problema, conceito, telas, modelo de monetização hipotético, próximos passos e CTA de entrevista. Não exponha informações de candidatos ou propostas publicamente. Implementar agendamento com disponibilidade real e convite após qualificação. O portal de parceiros é uma etapa posterior, não precisa ser construído para a landing inicial.

Não invente integrações, dados, provas sociais ou permissões. Se faltar uma chave, domínio, identidade jurídica ou política real, documente o bloqueio e mantenha modo demo.

## 6. Qualidade e entregáveis

- Lighthouse, análise de console e rede, navegação com teclado, contraste WCAG AA, estados de foco, imagens com dimensões reservadas, lazy loading abaixo do fold, prefers-reduced-motion e ausência de layout shift excessivo.
- Não deixe links quebrados, botões decorativos sem função, menus vazando, copy cortada, erros de console ou imagens inexistentes.
- Execute build, testes funcionais e screenshots de todas as seções. Revise visualmente o resultado e corrija problemas antes de apresentar.
- Entregue código organizado, lockfile, README de execução, lista de assets utilizados, decisões, limitações e checklist de validação. Não publique nem configure cobrança ou coleta real sem aprovação do responsável.
- Apresente capturas do resultado para aprovação, com alternativas somente quando houver uma diferença visual significativa. A identidade ainda está em exploração; preserve as decisões estratégicas já definidas.

Objetivo final: uma landing page que torne imediatamente compreensível que **a Orion Code é a Software House Parceira que transforma conhecimento em produtos e negócios tecnológicos**, com qualidade visual à altura dos projetos que quer construir.
