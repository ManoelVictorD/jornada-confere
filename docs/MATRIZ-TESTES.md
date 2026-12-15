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
| Acessibilidade | GAP nomeado (auditoria quíntupla 15/12/2026: evidência manual sem teste automatizado localizável) — dono Pôti, prazo 2026-12-21 |
| Visual/regressão | Identidade conferida no build local; sem screenshot diff automatizado — GAP nomeado (dono: Pôti; prazo: 2026-12-21) |
| Performance | GAP nomeado (auditoria quíntupla 15/12/2026: evidência manual sem teste automatizado localizável) — dono Pôti, prazo 2026-12-21 |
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
| Pentest | GAP nomeado (auditoria quíntupla 15/12/2026: evidência manual sem teste automatizado localizável) — dono Pôti, prazo 2026-12-21 |
| Mutação | GAP nomeado — sem mutation testing automatizado (dono: Pôti; prazo: 2026-12-21) |
| Property-based | Invariantes geradas no fuzz (total = soma dos períodos; divisor menor ⇒ valor-hora maior) |
| Snapshot | Exemplo fechado com valores exatos nos testes (R$ 208,44 / R$ 3,89) funciona como snapshot numérico revisado |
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

Correção A65 (15/12/2026): Acessibilidade, Performance e Pentest rebaixadas para GAP nomeado (dono Pôti, prazo 2026-12-21); GAPs de Visual/Mutação ganharam dono e data. GAP não é conformidade.
