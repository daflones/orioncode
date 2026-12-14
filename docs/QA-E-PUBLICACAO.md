# QA e publicação

## Verificações locais obrigatórias

- [ ] `npm install` e geração de lockfile.
- [ ] `npm run build` sem erros e `npm run preview`.
- [ ] Testar em Chrome, Firefox e Safari/iOS quando disponíveis.
- [ ] Capturar telas em 320, 375, 390, 430, 768, 1024, 1440 e 1920 px.
- [ ] Testar menu, todas as âncoras, filtros, os 8 modais (Escape, foco e retorno), FAQ e formulário completo, voltar etapa e erros de campo.
- [ ] Confirmar que modo demo não envia dados e que sucesso real só aparece após resposta positiva do endpoint.
- [ ] Testar teclado, leitores de tela, contraste, movimento reduzido e zoom 200%.
- [ ] Verificar carregamento de fontes, assets, layout shift, console, network e Lighthouse.

## Antes de habilitar o endpoint

- [ ] Validar campos também no servidor, normalizar entradas e aplicar limites de tamanho e taxa.
- [ ] Implementar armazenamento protegido e revisão de acesso, retenção, exclusão e backup.
- [ ] Definir identificação jurídica, canal de contato e política de privacidade verdadeira; revisar bases legais e termos.
- [ ] Configurar envio por HTTPS, CORS restrito aos domínios reais, antispam e tratamento de falhas. Não colocar segredos em variáveis VITE_.
- [ ] Proibir dados pessoais em eventos de analytics e logs desnecessários.
- [ ] Revisar marca, titularidade dos ativos, licenças de dependências e copy com responsável.
- [ ] Configurar domínio orioncode.tech, HTTPS e metadata social, após aprovação.

## Estado da entrega inicial

O ambiente de criação não conseguiu resolver registry.npmjs.org (EAI_AGAIN). Não há build executado, lockfile, teste de navegador nem deploy verificado. O código e assets passaram por verificações estáticas descritas em `QA-STATIC.txt`, que não equivalem a teste funcional.
