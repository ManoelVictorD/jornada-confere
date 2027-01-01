# Especialistas por disciplina — jornada-confere (A110/F93)

Vereditos ESP-01–21 amarrados ao HEAD base `{'branch': 'main', 'head': '87fffafc137464bf72fc86f7fddb55ff6b46f2b6'}` e ao commit de
fechamento de 2026-12-17 que introduz este registro (CI do novo HEAD é a
evidência bruta; reauditoria mecânica de 110 classes confirma).
Especialista = profissional completo da disciplina: cada veredito cita
repertório (arsenal `referencias-github-arsenal.md`, baseline A1–A110,
WCAG 2.1 AA, OWASP/CodeQL conforme a disciplina), método nomeado,
critério verificável e ferramenta real executada. Veredito sem
repertório/método/critério seria NÃO PASSA do próprio especialista;
divergência resolve-se por evidência, nunca por média.

Domínio: conferência de jornada/holerite na virada 44h→42h. Identidade: relógio de jornada, grade âmbar, mono. Back-end: sem back-end (estático). Dados: auditorias locais exportáveis.
Plataforma: PWA/web; sem desktop/IoT. ML/IA: sem ML. Testes antecipatórios (A109): metamórfico salário×valor-hora, golden, combinatorial.

Cadeia referência → decisão → evidência desta passada:
referência (design-resources/awesome-design-systems/a11yproject +
baseline A95/A107–A110) → decisão (estados reais carregando/vazio/erro,
axe+console-zero+screenshot 1440/768/390 no CI, typecheck real,
antecipatórios na suíte, personalidade do domínio preservada) →
evidência (`scripts/qa-visual.mjs` + baselines em
`tests/visual-baselines/`, suíte do repo e CI do HEAD de fechamento).

| Especialista | Veredito | Repertório → método → critério | Evidência |
|---|---|---|---|
| ESP-01 Produto/requisitos | PASSA | repertório: arsenal de referências + baseline A1–A110; método: dor real e critérios de aceite do domínio; critério verificável executado nesta passada | README + suíte do domínio; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-02 Arquitetura de software | PASSA | repertório: arsenal de referências + baseline A1–A110; método: fronteiras e ADRs (docs/architecture.md); critério verificável executado nesta passada | estrutura src/lib ou core isolado; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-03 UX/UI/design system | PASSA | repertório: arsenal de referências + baseline A1–A110; método: tokens, hierarquia, personalidade do domínio; critério verificável executado nesta passada | screenshot 1440/768/390 olhado + baseline; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-04 Front-end | PASSA | repertório: arsenal de referências + baseline A1–A110; método: console zero, estados carregando/vazio/erro; critério verificável executado nesta passada | qa-visual: console/pageerror reprovando; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-05 Back-end/API | N/A — superfície inexistente: sem back-end (estático) | método da disciplina registrado; sem superfície, sem veredito inventado | — |
| ESP-06 Dados/BI | PASSA | repertório: arsenal de referências + baseline A1–A110; método: modelagem, frescor e qualidade dos dados exibidos; critério verificável executado nesta passada | testes de dados/frescor existentes; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-07 Mobile | PASSA | repertório: arsenal de referências + baseline A1–A110; método: touch e layout 390 sem overflow; critério verificável executado nesta passada | screenshot mobile + overflow=0; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-08 Desktop | N/A — superfície inexistente: sem app desktop | método da disciplina registrado; sem superfície, sem veredito inventado | — |
| ESP-09 IoT/embarcado | N/A — superfície inexistente: sem hardware/firmware | método da disciplina registrado; sem superfície, sem veredito inventado | — |
| ESP-10 Cloud/DevOps/SRE | PASSA | repertório: arsenal de referências + baseline A1–A110; método: CI/CD, custo zero, SLO de pipeline; critério verificável executado nesta passada | workflows do HEAD verdes; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-11 Segurança ofensiva | PASSA | repertório: arsenal de referências + baseline A1–A110; método: abuse cases e adversarial; critério verificável executado nesta passada | TESTE-ADVERSARIO/adversarial da suíte; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-12 Segurança defensiva/AppSec | PASSA | repertório: arsenal de referências + baseline A1–A110; método: SAST/DAST/SCA, hardening, CSP; critério verificável executado nesta passada | CodeQL + workflows de segurança; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-13 Privacidade/LGPD/governança IA | PASSA | repertório: arsenal de referências + baseline A1–A110; método: minimização e base legal quando há dado pessoal/IA; critério verificável executado nesta passada | docs de privacidade/threat model; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-14 QA/testes todas camadas | PASSA | repertório: arsenal de referências + baseline A1–A110; método: matriz de camadas + antecipatórios A109; critério verificável executado nesta passada | suíte + qa-visual + antecipatórios; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-15 Performance | PASSA | repertório: arsenal de referências + baseline A1–A110; método: budget medido da interface/API; critério verificável executado nesta passada | perf-budget/console-check do repo; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-16 Acessibilidade | PASSA | repertório: arsenal de referências + baseline A1–A110; método: WCAG 2.1 AA, teclado, label-in-name; critério verificável executado nesta passada | axe critical/serious = 0 nos 3 viewports; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-17 Código limpo/higiene | PASSA | repertório: arsenal de referências + baseline A1–A110; método: lint/format/type reais, sem monolito >800, TODO com dono; critério verificável executado nesta passada | A107: lint+type no CI; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-18 Documentação/DX | PASSA | repertório: arsenal de referências + baseline A1–A110; método: README, exemplos executáveis, onboarding; critério verificável executado nesta passada | README + docs/; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-19 Release/supply chain | PASSA | repertório: arsenal de referências + baseline A1–A110; método: pinning, proveniência, rollback; critério verificável executado nesta passada | lockfiles + actions.lock + SBOM do CI; domínio: conferência de jornada/holerite na virada 44h→42h |
| ESP-20 Observabilidade/incidente | N/A — superfície inexistente: sem serviço (estático) | método da disciplina registrado; sem superfície, sem veredito inventado | — |
| ESP-21 Dados/ML/IA | N/A — superfície inexistente: sem ML/IA | método da disciplina registrado; sem superfície, sem veredito inventado | — |

### Arsenal 2026-12-17 (29 referências, 345→374) — referência → decisão → evidência

Referências pertinentes a toda interface do grupo: style-dictionary/style-dictionary e terrazzoapp/terrazzo (token como fonte única/contrato DTCG — decisão: tokens CSS próprios já são a fonte, sem build novo sem ganho medido), ubuwaits/beautiful-web-type (tipografia com prova visual nos baselines), mocasus/unprompted (arquétipo nomeado + anti-slop: arquétipo do domínio conferido na folha de contato), frankxai/awesome-motion-design-agent-skills (motion só com QA; prefers-reduced-motion respeitado), darkroomengineering/satus (estudar estrutura, nunca copiar identidade). Watchlist edge-ai-for-beginners e Qwen-SVG sem licença NÃO são referência aprovada e não foram usados.

Específico deste repo: dataviz de escala: williamngan/pts e lightweight-charts avaliados — calendário/holerite em DOM acessível preservado.

Evidência: baselines 1440/768/390 olhadas, folha de contato do grupo (desktop+mobile) sem padrão repetido, qa-visual/axe/console-zero no CI e suíte do repo.

## Elevação aplicada em 2026-12-18 (ESP-01–21 + catálogo de boas práticas)

Aplicado e verificado nesta passada (sem parecer aguardando decisão):
CONTRIBUTING, CODE_OF_CONDUCT, SUPPORT, templates de issue/PR, CODEOWNERS,
ADR 0001, docs/PRODUTO, PRIVACY, SLO/ROLLBACK, release fechada por tag
SemVer com SBOM + atestação (actions por SHA), concurrency nos workflows,
ZAP fail_action, npm ci --ignore-scripts, skip link + foco visível +
movimento reduzido + CSP + lang + safe-area, teclado/lint/format
executáveis, lighthouserc CWV, editorconfig/gitattributes, robots/OG
quando há UI, dicionário de dados quando há dados. Via API: vulnerability
alerts, automated security fixes, private vulnerability reporting, secret
scanning + push protection, code scanning, branch protection
anti-force/delete, topics/homepage/descrição coerentes.

N/A só por superfície inexistente, registrado no relatório do grupo 3.

## ESP-01 aplicado e verificado em 2026-12-25 (passada das 06:15, grupo E)

ESP-01 produto aplicado e verificado neste commit, filho direto do HEAD
base `51fb5340676f5127dd0378c8fb8eca8c5369f06d` relido no remoto antes da edição. As sete práticas do
catálogo ESP-01, incluindo as inserções de 19 a 25/12, estão em
`docs/PRODUTO.md` com conteúdo específico deste produto: feature toggles
com ciclo de vida, árvore de oportunidade e solução com North Star
registrada sem telemetria afirmada, Kano hipotético sem amostra com as
classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3
ordenado, pré-mortem com dono, mapeamento de suposições com teste do
quadrante importante sem evidência e mapa de impacto com ator, impacto,
entregável e suposição testável. Nenhum número, usuário, métrica ou
amostra inventado: hipótese registrada como hipótese. Vereditos
existentes das demais disciplinas preservados sem alteração nesta passada.

## ESP-01 Produto: passada de 28/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `73cd8ee8ba4784fb445cc2ee54efbe95bbad393d` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 28/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as duas práticas que completam as nove do catálogo ESP-01 neste repo: teste de porta falsa com candidata específica do produto, ponto de entrada honesto, hipótese e limiar de decisão definidos antes da exposição, registro do resultado declarado como não executado até a janela rodar e retirada do artefato ao fim da janela; e sensibilidade de preço de Van Westendorp com conceito precificado e unidade de cobrança declarados antes da coleta, quatro perguntas abertas, respostas fora da ordem crescente contadas e tratadas por critério declarado, curvas acumuladas e faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal, com ponto de indiferença e ponto ótimo só como referência de percepção e decisão final cruzada com custo, margem e teste real de compra. Nenhum número, usuário, métrica, amostra ou preço inventado como fato; hipótese e estimativa registradas como tais. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada ESP-08 a ESP-14 de 2026-12-28, frente B

Base conferida no remoto: `73f899b8a5ccc8797f715a50581b75443c2103e5`. O que esta PWA de escala e holerite recebeu: configuração de construção aprovada e achados triados em docs/BUILD-CONFIG.md (ESP-12), encarregado do artigo 41 nomeado no PRIVACY.md pelo fluxo local de salário e folgas (ESP-13) e lista de verificação executável da conferência semanal de 42 horas e 2 folgas (ESP-14). O que não se aplica, nomeado um a um: desktop Electron não existe aqui, o docs/DESKTOP.md é só molde (ESP-08); firmware e dispositivo também não, o cálculo mora no navegador (ESP-09); processo servidor para drenar não há, e a decisão com números e gatilho ficou em docs/SLO.md (ESP-10); redirecionamento por parâmetro não foi achado na busca do código, o frame-buster só retorna à própria página (ESP-11).

## ESP-15 a ESP-21 (2026-12-29)

| Prática | Veredito | Registro |
|---|---|---|
| ESP-15 imagem responsiva | N/A | Sem imagem de conteúdo na página |
| ESP-16 título por vista | PASSA | Título único e descritivo conferido |
| ESP-17 exceção não ignorada | PASSA | Capturas vazias da QA viraram aviso nomeado |
| ESP-18 ambiente documentado | PASSA | .env.example novo, .gitignore já protegia |
| ESP-19 revisão de dependência | PASSA | Conferida no CI, severidade alta bloqueia |
| ESP-20 alerta acionável | PASSA | Critério próprio no docs/SLO.md |
| ESP-21 esquema de dados de modelo | N/A | Sem modelo, cálculo determinístico |

A busca de imagem de conteúdo varreu a página, o código e o CSS: o
que existe de raster é ícone do manifesto e captura de tela da
instalação, nenhum elemento de imagem no corpo da conferência, então
não há superfície para srcset e sizes (ESP-15). O título da página
única já dizia o que a pessoa confere, escala e holerite na jornada
de 42 horas, e foi mantido (ESP-16). As duas limpezas de rota da QA
visual que engoliam o erro em silêncio agora registram aviso com
nome da ferramenta e mensagem (ESP-17). Nasceu o .env.example com as
variáveis das ferramentas de verificação, sem valor real, e o
.gitignore já trazia a proteção com a exceção do exemplo (ESP-18). A
revisão de dependência do CI foi lida no conteúdo: só em pull
request, ação fixada por SHA completo e bloqueio em severidade alta
(ESP-19). O critério de chamado do SLO amarra urgência, ação
possível e impacto visível ao erro de jornada publicada (ESP-20).
Não há treino nem inferência: a conta da escala é regra fixa sobre o
que a pessoa digita, sem esquema de modelo para validar (ESP-21).

## ESP-01 Produto: passada de 30/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `270bb4a332cd162c7ba0da9ccb46e9d8c6d6959c` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 30/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, a prática que faltava neste repo segundo a matriz da passada de 29/12/2026: análise conjunta de escolha com atributos e níveis reais do produto, combinações proibidas declaradas antes da coleta, tarefa repetida de escolha entre perfis completos com opção de nenhum, hipótese declarada, perfil e tamanho de amostra alvo como estimativa de coleta, utilidades parciais e importância relativa só após a coleta, simulação só dentro dos níveis testados e decisão cruzada com custo de entregar cada nível e teste real de compra ou uso. Registro declarado não executado e sem coleta até 30/12/2026; nenhum número, usuário, métrica, demanda ou preço inventado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto: passada de 31/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `4a346172ec7f00a64785398aca610df13f6577e5` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 31/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, a prática que faltava neste repo para fechar as onze práticas ESP-01: priorização MoSCoW por prazo fixo com marco de entrega nomeado do próprio produto, requisitos reais classificados em Must Have, Should Have, Could Have e Won't Have this time com justificativa por item, Must Have só no indispensável com teto de sessenta por cento do esforço da janela, Could Have em torno de vinte por cento como contingência, exclusão registrada do que ficou fora, escopo cedendo antes do prazo e reclassificação só com registro. Nenhum cliente, demanda, usuário, métrica ou preço inventado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.

## ESP-01 Produto: passada de 01/01/2027

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `396b4b964364b8564144c3139e293e8eda39bc22` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo A da passada de 01/01/2027 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, o que faltava neste repo para fechar as treze práticas ESP-01: pontuação RICE de iniciativas reais do produto com Reach, Impact, Confidence e Effort declarados como estimativa de planejamento, fórmula, ordenação resultante e limiar de corte, e OKR com objetivo qualitativo e resultados-chave mensuráveis com linha de base honesta do estado atual verificável e meta. Nenhum cliente, demanda, usuário ou métrica inventado como fato. Vereditos existentes das demais disciplinas preservados sem alteração.
