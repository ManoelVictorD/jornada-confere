# Jornada Confere — sua escala e seu holerite de dezembro já estão na jornada de 42h?

[![CI](https://github.com/ManoelVictorD/jornada-confere/actions/workflows/ci.yml/badge.svg)](https://github.com/ManoelVictorD/jornada-confere/actions/workflows/ci.yml)
[![Deploy Pages](https://github.com/ManoelVictorD/jornada-confere/actions/workflows/pages.yml/badge.svg)](https://github.com/ManoelVictorD/jornada-confere/actions/workflows/pages.yml)

**Demo:** https://manoelvictord.github.io/jornada-confere/

A jornada cai para **42h semanais com 2 folgas a partir de 16/12/2026** (EC 141/2026) e o **divisor** do salário muda de **220 para 210** — o valor-hora sobe 4,76% na virada. Dezembro de 2026 é o mês partido ao meio: 15 dias na regra antiga, 16 na nova. E ninguém sabe conferir se a escala, a hora extra e o holerite já acompanharam. O erro clássico é pagar o período novo ainda com o divisor velho.

O **Jornada Confere** audita os dois lados, num PWA gratuito, offline e sem cadastro:

1. **Holerite antes × depois.** Informe salário base, horas extras de cada período e quanto foi pago em cada um. O app calcula o esperado com o divisor de cada período, mostra o carimbo **Confere / A menor / A maior** e expõe a conta do erro clássico (período novo com divisor 220).
2. **Escala de dezembro clicável.** Toque nos dias para marcar folgas; cada semana (segunda a domingo) é conferida contra o limite da regra do período e as 2 folgas. Semana que cruza a virada usa limite ponderado, rotulado como estimativa.
3. **Relatório contestável.** Conta passo a passo, fonte declarada, parâmetros usados, limites da simulação e um modelo educado de pedido da memória de cálculo ao RH — para copiar, imprimir ou baixar.

## Como usar

1. Abra a [demo](https://manoelvictord.github.io/jornada-confere/) (ou instale como aplicativo — é um PWA).
2. Troque o exemplo pelos seus números: salário, horas extras antes/depois de 16/12 e o pago de cada período.
3. Marque suas folgas no calendário de dezembro.
4. Gere o relatório e, se der **A menor**, peça a memória de cálculo com o modelo pronto.

Tudo roda no seu aparelho: sem servidor, sem cadastro, sem rastreamento, sem nome/CPF/empresa. Depois da primeira visita, funciona offline.

## Fonte e o que é editável

Fonte declarada: **EC 141/2026, conforme a pauta de pesquisa aprovada em 13/12/2026** — jornada de 42h semanais com 2 folgas a partir de 16/12/2026 e divisor 220 → 210. Confira o texto oficial publicado e a sua convenção coletiva.

Só esses quatro dados vêm da fonte. Todo o resto é **parâmetro editável, rotulado na tela**: adicional de hora extra (inicial 50%), jornada semanal anterior (inicial 44h), horas por dia (inicial 8h24, a média de 42h em 5 dias) e tolerância de arredondamento. Parâmetro editável nunca é apresentado como regra oficial — os testes reprovam se o rótulo sumir da base.

## Limites honestos

- **Simulação educativa, sem certeza jurídica.** Não é parecer, não substitui sindicato, advogado ou o RH.
- Não considera DSR sobre horas extras, adicional noturno, banco de horas, faltas, atrasos nem verbas específicas da sua convenção coletiva — some manualmente se fizerem parte da sua rubrica.
- Semana da escala que cruza a virada usa limite ponderado pelos dias de cada regra: estimativa para perguntar, não regra oficial.
- O valor-hora intermediário é fracionário e só arredonda no total do período, como a rubrica fechada do holerite.

## Desenvolvimento

Requer Node.js 24.24.0 ou superior (patch de segurança vigente).

```bash
npm ci
npm run dev      # desenvolvimento
npm test         # testes (Vitest)
npm run fuzz     # fuzzing das funções puras (2000 iterações, seed fixo)
npm run build    # build de produção (dist/)
npm run console-check -- http://127.0.0.1:4173/   # console silencioso (A39)
```

Estrutura: `src/lib/regras.js` (dados da virada com fonte + parâmetros editáveis rotulados), `jornada.js` (auditoria em centavos/minutos, escala do mês), `validators.js` (entrada não confiável), `relatorio.js` (relatório contestável), `store.js` (localStorage), `src/main.js` (interface). Sem dependência de runtime. Matriz de testes por camada em [docs/MATRIZ-TESTES.md](docs/MATRIZ-TESTES.md).

## Segurança

PWA 100% local: CSP restritiva, DOM via `textContent` (dado do usuário nunca vira HTML), service worker que só cacheia o shell público, CI com testes, fuzzing, Gitleaks (trava A51), TruffleHog, Semgrep, CodeQL, Trivy, ZAP, OSSF Scorecard, SBOM, trava do canário (A49) e console silencioso. Detalhes em [THREAT-MODEL.md](THREAT-MODEL.md) e [SECURITY.md](SECURITY.md).

Canary token (A49): **ressalva registrada em 15/12/2026:** a geração pela rota web do canarytokens.org ficou aguardando aprovação do cartão de envio (POST /generate bloqueado, HTTP 403 policy_denied) e a rota alternativa canarytokens.com também não retornou token nesta passada. Plantar a URL https do canário aqui e no THREAT-MODEL assim que a geração sair — nunca inventar URL, nunca acessá-la. O workflow `canary-trava.yml` já está no repo e reprova enquanto a URL não estiver plantada, para a ressalva não virar esquecimento.

## Licença

MIT — ver [LICENSE](LICENSE).
