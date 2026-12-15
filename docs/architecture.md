# Arquitetura — Jornada Confere

PWA estático, sem framework e sem dependência de runtime. Build com Vite; publicação no GitHub Pages a partir de `dist/`.

## Módulos (`src/lib/`)

| Módulo | Responsabilidade |
| --- | --- |
| `regras.js` | Dados da virada (42h, 2 folgas, divisor 220 → 210, 16/12/2026) com fonte declarada × parâmetros editáveis rotulados. Fonte única da verdade. |
| `jornada.js` | Matemática pura em centavos/minutos: valor-hora por divisor, auditoria antes/depois com veredito, corte do mês na virada, análise da escala semana a semana. |
| `validators.js` | Entrada não confiável: valor pt-BR, percentual, divisor, duração (`8h24`/`8:24`/`8,5`), data. Nunca lança exceção. |
| `relatorio.js` | Relatório contestável em texto: conta passo a passo, fonte, parâmetros, limites e modelo de pedido ao RH. |
| `store.js` | Conferências no localStorage (só números), exportação/importação JSON com validação estrita. |

`src/main.js` monta a interface com `textContent` (dado do usuário nunca vira HTML). `public/sw.js` cacheia só o shell público e assets com hash; `public/manifest.webmanifest` torna o app instalável.

## Decisões

- **Centavos e minutos inteiros**: o valor-hora intermediário é fracionário e só arredonda no total do período, como a rubrica fechada do holerite.
- **Antes/depois sempre separados**: dezembro/2026 é auditado em dois períodos com o divisor de cada um; a conta com o divisor velho no período novo é exibida explicitamente.
- **Honestidade de dados como invariante de código**: parâmetro fora da fonte nasce editável e rotulado; testes reprovam se o rótulo sumir. Semana mista é estimativa rotulada, nunca regra oficial.
- **CSP sem `frame-ancestors`** (só vale por header; em meta gera mensagem no console — A39) + frame-buster em JS.

## CI/CD

`ci.yml` (lint, testes, build, fuzz, npm audit + trava A36, Gitleaks com trava A51, Trivy, Semgrep, CodeQL, Dependency Review, SBOM, actions.lock, zizmor, Socket Firewall, console silencioso A39), `pages.yml`, `scorecard.yml`, `secret-scan.yml` (TruffleHog), `zap.yml` (DAST semanal), `uptime.yml` (horário), `canary-trava.yml` (A49), Dependabot semanal com cooldown. Actions fixadas por SHA; permissões mínimas; timeout-minutes em todos os jobs.
