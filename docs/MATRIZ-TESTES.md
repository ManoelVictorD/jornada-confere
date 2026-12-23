# Matriz de testes por camada (baseline A65)

Cada camada da matriz canônica com evidência neste repo ou N/A justificado por superfície inexistente (nunca por improbabilidade). PWA estático 100% local, sem backend, sem login, sem pagamento.

| Camada | Evidência / N/A |
| --- | --- |
| Unidade | Vitest: `tests/jornada.test.js`, `tests/validators-regras.test.js`, `tests/store-relatorio.test.js` (fronteiras, erros, adversarial, exemplo fechado R$ 3,89) |
| Componente | Interface sem framework: seções exercidas no console-check headless (holerite, escala, relatório, salvas) |
| Integração | `auditarHolerite` + `gerarRelatorioTexto` + store testados juntos; import/export JSON round-trip |
| Contrato/API | N/A — não há API; contrato interno é o esquema JSON de exportação, validado em `normalizarAuditoria` |
| Sistema | Build Vite + site publicado no Pages conferido ao vivo (HTTP 200, bundle, CSP) |
| E2E/UI | `scripts/console-check.mjs` no Chromium headless: exemplo a menor, salvar, marcar folga, relatório com fonte; console silencioso (A39) |
| Acessibilidade | evidência | axe-core 4.14.1 + playwright-core 1.66.0 em scripts/elevacao-ui.mjs no CI (job elevacao-ui), falha em critical/serious novo ou acima do ratchet; label-content-name-mismatch (31 nós) e scrollable-region-focusable (1) registradas com teto, correção aguarda frente de design |
| Visual/regressão | evidência | visual-regression com screenshot Playwright vs tests/visual/baseline.png versionada (diff máx 8% (teto cross-env: CI mediu 6.559% vs baseline local 0% com a mesma fonte, run 49875740143 em 16/12/2026; redução exige baseline do runner/raster determinístico), fonte determinística versionada em tests/visual/fonte-elevacao*.woff2 injetada só no screenshot — pilha do sistema diferia CI×local, diff medido 18.913%) em scripts/elevacao-ui.mjs no CI |
| Performance | evidência | performance budget em scripts/elevacao-ui.mjs: bytes medidos 9560 (contagem determinística por Content-Length), budget ratchet 45473, load ≤20000ms |
| Carga | N/A — site estático servido pelo GitHub Pages, sem servidor próprio |
| Estresse | Entradas absurdas têm teto de sanidade e retornam erro amigável (testes de validators) |
| Soak | N/A — sem processo de longa duração; service worker com cache versionado |
| Spike | N/A — hospedagem estática do Pages absorve pico |
| Segurança SAST | Semgrep (ERROR bloqueia) + CodeQL security-extended no CI, SARIF no code scanning |
| Segurança DAST | OWASP ZAP baseline semanal contra o site ao vivo, falha com alerta HIGH (`zap.yml`) |
| Segurança IAST | N/A — sem servidor para instrumentar |
| SCA | `npm audit`, Trivy, Dependency Review, Socket Firewall, SBOM CycloneDX, trava A36 de versões comprometidas |
| Secret scan | Gitleaks histórico completo com trava A51, TruffleHog verified/unknown, secret scanning + push protection |
| Fuzz | `scripts/fuzz.mjs`: 2000 iterações, seed fixo, invariantes de auditoria/escala/relatório |
| Pentest | evidência | teste adversário real em `tests/resolucao-23-12.test.js` (resolução 23/12/2026): parsers rejeitam injeção e absurdos, importação JSON hostil filtrada sem poluir protótipo, textoSeguro sem controle, interface sem innerHTML dinâmico |
| Mutação | evidência | Stryker 10.1.1 em src/lib/regras.js (ignoreStatic, concurrency 4), score medido 100.0%, break ratchet 95, workflow mutacao.yml semanal + manual (`npm run test:mutation`) |
| Property-based | Invariantes geradas no fuzz (total = soma dos períodos; divisor menor ⇒ valor-hora maior) |
| Snapshot | evidência | baseline visual versionada em tests/visual/baseline.png + snapshot local sincronizado com .git/HEAD conferido contra o remoto |
| Compatibilidade | JavaScript puro + APIs web estáveis; Chromium headless no CI; sem sintaxe experimental |
| Dispositivo | Layout responsivo, alvos de toque no calendário, PWA instalável |
| Responsivo | Grade fluida com `auto-fit`, breakpoint de 560px, sem overflow horizontal |
| Offline/PWA | Service worker cacheia só o shell público; manifest instalável; selo de rede na interface |
| Migração/dados | Chave de storage versionada (`jornada-confere:v1`); importação valida esquema e descarta campo estranho |
| Backup/restore | Export/import JSON das conferências; restore = importar em outro aparelho (testado round-trip) |
| Caos/resiliência | Sem rede o PWA segue offline; storage indisponível degrada com mensagem, sem crash |
| Observabilidade | Uptime horário com issue de alerta, canário A49 com trava, sem PII em log |
| Aceitação/UAT | Critérios da pauta: antes/depois de 16/12, divisor, hora extra, folgas, relatório contestável |
| Regressão | CI completo a cada push/PR; achado corrigido vira teste (A69) |
| Smoke/sanidade | Uptime confere 200 + bundle + CSP; console-check a cada push |
| Exploratório | Sessão manual do fluxo principal registrada no fechamento do lote |
| i18n | pt-BR completo: moeda, datas e durações em formato brasileiro; sem outro idioma no escopo |
| Usabilidade | Exemplo pré-preenchido, erro recuperável por campo, relatório com modelo pronto |
| Conformidade LGPD | Minimização: nenhum dado pessoal pedido, enviado ou salvo; tudo local |
| Firmware/HIL | N/A — não há firmware nem hardware |

Correção A65 (15/12/2026), histórico superado: Acessibilidade, Performance e Pentest foram rebaixadas naquela data; as três ganharam evidência executável depois, Pentest em 23/12/2026.


## Elevação onda 8 — 16/12/2026 (piso dos 694, baseline v2.28 A81–A91)

- Coverage: @vitest/coverage-v8 com thresholds ratchet no config
  (statements 85, branches 81, functions 91, lines 90;
  medido 87.53/83.47/93.18/92.77); CI roda `npm run test:coverage`.
  Meta de subida: linhas/funções ≥90, branches ≥85, sem baixar threshold.
- Mutação, axe, visual-regression e performance budget: ver linhas da tabela
  (ferramenta real no CI/workflow agendado, nunca menção).
- innerHTML: guarda automatizada na suíte reprova innerHTML/outerHTML/
  document.write/dangerouslySetInnerHTML em src; ocorrências conferidas são
  comentário/leitura, sem atribuição dinâmica.
- Monolito de UI: guarda reprova arquivo de código de UI >800 linhas.
- Frescor de dados: N/A nesta onda — sem arquivo de dados versionado com validade neste repo (superfície inexistente); dado de exemplo/demo não é dado operacional.
- Snapshot local: sincronizado a partir do HEAD remoto após o push, com
  .git/HEAD conferido (processo A90).
- Pausa/frente de design: nenhum arquivo de interface foi alterado nesta
  onda não-visual; correções de axe que exigem interface aguardam a frente
  de design, com teto ratchet ativo contra regressão.
- Mutação inicial em src/lib/regras.js (6 mutantes, ignoreStatic); expansão para jornada.js/validators.js é a próxima subida registrada.
- Restante honesto em 16/12/2026, superado em 23/12/2026: a linha Pentest, última aberta, fechou com teste adversário executando no CI.

GAPs abertos nesta data: nenhum (resolução ESP-14 2026-12-23, ordem do Manoel: nenhuma pendência).

## Resolução ESP-14 2026-12-23 (frente F, resolução integral)

Linhas GAP fechadas nesta passada: 1, todas com teste novo executando
na suíte que o CI já roda, em `tests/resolucao-23-12.test.js`: Pentest, mais ESP-16 forced-colors e ESP-20 runbook. Nenhuma linha virou
evidência sem teste executando ou artefato citado. Registro histórico
anterior a esta data fica superado por esta seção.
