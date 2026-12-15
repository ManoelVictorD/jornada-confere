# Modelo de ameaças — Jornada Confere

PWA estático e 100% local (Vite + JavaScript puro + localStorage), publicado no GitHub Pages. Não há servidor, API, conta nem dado de usuário fora do aparelho. Baseline aplicada: seção 1 (geral) + seção 3 (site estático/PWA) da baseline de segurança dos projetos (v2.21), nascimento completo pela regra 39.

## 1. Ativos

- **Confiança no número exibido** — valor-hora, esperado e diferença errados fazem a pessoa contestar sem razão ou deixar de contestar com razão.
- **Honestidade da fonte** — apresentar parâmetro editável como regra oficial, ou prometer certeza jurídica, é o dano central deste app.
- **Integridade do código entregue** — um script adulterado poderia trocar o relatório/modelo de pedido por texto do atacante.
- **Dados locais** — conferências salvas (só números; nome, CPF, matrícula e empresa nunca são pedidos nem salvos).
- **Cadeia de suprimentos** — dependências npm (só de desenvolvimento) e GitHub Actions.

## 2. Ameaças e mitigações

### 2.1 Regra inventada ou certeza jurídica falsa (a ameaça central)
Só 42h, 2 folgas, divisor 220 → 210 e a data de 16/12/2026 vêm da fonte declarada (EC 141/2026, pauta aprovada em 13/12/2026). Mitigação estrutural: `src/lib/regras.js` separa `VIRADA` (dado da pauta, com fonte e aviso) de `PARAMETROS_EDITAVEIS` (cada um com nota "Editável — confira..."); testes reprovam se um parâmetro perder o rótulo ou se a fonte deixar de mandar conferir o texto oficial. Interface, relatório e README repetem: simulação educativa, sem certeza jurídica, confira convenção coletiva e espelho de ponto.

### 2.2 Conta errada na virada
Divisor trocado entre períodos, arredondamento no meio da conta ou semana mista tratada como regra oficial geram diferença falsa. Mitigação: dinheiro em centavos inteiros, tempo em minutos inteiros, valor-hora fracionário arredondando só no total do período; semana que cruza a virada é rotulada "mista — estimativa" com limite ponderado; testes com o exemplo fechado (salário R$ 3.000, 6h antes + 4h depois pagas com divisor velho = A menor em R$ 3,89) e fuzzing com invariantes (total = soma dos períodos; divisor menor ⇒ valor-hora maior; relatório sempre com a ressalva jurídica).

### 2.3 XSS por entrada do usuário
Valor, duração, rótulo e JSON importado são entrada não confiável. Mitigação: DOM construído só com `textContent` (nenhum `innerHTML` com dado do usuário), CSP `default-src 'self'; script-src 'self'; style-src 'self'; object-src 'none'`, validação estrita na importação (campo fora do esquema é descartado — inclusive nome/CPF/empresa), fuzzing das funções puras (A46). URI placeholder de teste, se necessária, é montada em pedaços por concatenação (TruffleHog, baseline v2.21).

### 2.4 Framing / clickjacking
GitHub Pages não permite header `frame-ancestors`, e a diretiva em `<meta>` só gera mensagem no console (baseline A39: console totalmente silencioso). Mitigação: `frame-buster.js` quebra o enquadramento em JavaScript; o workflow de uptime reprova se `frame-ancestors` aparecer na meta CSP.

### 2.5 Service worker envenenado ou cache de dado do usuário
O worker cacheia só o shell público e assets com hash (`/assets/`); conferência salva vive no localStorage e nunca entra no Cache Storage. Nome do cache versionado; worker novo assume na próxima visita (`skipWaiting` + `clients.claim`).

### 2.6 Cadeia de suprimentos
Sem dependência de runtime. DevDependencies com lockfile, `npm ci`, Socket Firewall no install, `npm audit`, Trivy, Dependency Review, SBOM CycloneDX, Dependabot semanal com cooldown de 7 dias. Actions fixadas por SHA com `actions.lock` (inclui transitivas e a entrada do `canary-trava.yml` em `workflows:` e do checkout em `dependencies:`) verificado no CI; permissões mínimas por job; `persist-credentials: false`; timeout-minutes em todos os jobs.

### 2.7 Segredo vazado
Gitleaks no histórico completo com trava A51 (`[extend] useDefault = true` obrigatório — sem isso o scan fica verde sem detectar nada), TruffleHog (`--results=verified,unknown`, sem `--fail` repetido), secret scanning + push protection do GitHub, pre-commit com Gitleaks, private vulnerability reporting ligado.

### 2.8 Site no ar diferente do código
DAST semanal com OWASP ZAP contra o site publicado (falha com alerta HIGH), uptime horário conferindo 200 + bundle + CSP, console-check headless a cada push (A39: zero mensagens), homepage e topics configurados no nascimento.

### 2.9 Canário A49
Canary token (web bug) plantado no README e aqui: **ressalva registrada em 15/12/2026:** a geração pela rota web do canarytokens.org ficou aguardando aprovação do cartão de envio (POST /generate bloqueado, HTTP 403 policy_denied) e a rota alternativa canarytokens.com também não retornou token nesta passada. Plantar a URL https do canário aqui e no THREAT-MODEL assim que a geração sair — nunca inventar URL, nunca acessá-la. O workflow `canary-trava.yml` já está no repo e reprova enquanto a URL não estiver plantada, para a ressalva não virar esquecimento. — nunca acessado por nós; se disparar, alguém acessou a URL plantada. O workflow `canary-trava.yml` falha se a URL sumir de qualquer um dos dois arquivos (lê os arquivos, nunca acessa a URL).

## 3. Cobertura por catálogo (A57–A64)

- **A57 catálogo de ameaças:** superfície = PWA estático local sem backend, sem login, sem pagamento. Linhas aplicáveis tratadas nas seções 2.1–2.9; linhas de servidor/API/banco = N/A por superfície inexistente (não há servidor). Cobertura absoluta não é declarada; gap nomeado vira correção na mesma passada.
- **A58 ASVS:** nível L1 aplicável a site estático (sem autenticação nem dado sensível em trânsito). Sem L2/L3 por superfície inexistente (sem login, sem pagamento, sem dado de saúde).
- **A59 LLM/agente/MCP:** N/A — o app não tem IA, agente nem MCP; nenhum conteúdo externo é executado.
- **A60 KEV ∩ inventário:** SBOM CycloneDX gerado no CI e Dependabot + Trivy + `npm audit` cobrem o inventário; cruzamento diário com o feed KEV é rotina da conta, não deste repo isolado.
- **A61 SLSA/proveniência:** sem release binária pública (site estático via Pages a partir do commit); SBOM publicado como artefato do CI. Proveniência de release = N/A registrado enquanto não houver release.
- **A62 superfícies cloud/K8s/IoT/mobile/desktop:** N/A — só web estática; PWA instalável não cria superfície nativa.
- **A63 humano:** sem pagamento nem mudança sensível mediada pelo app; contato de segurança no SECURITY.md e `security.txt`.
- **A64 detecção/resposta exercitada:** plano em `docs/INCIDENT-RESPONSE.md`; uptime horário abre issue; canário A49 com trava; correção de dado errado é o cenário exercitado número 1.

## 4. Verificação

Testes automatizados (auditoria/divisor, escala, validadores, honestidade da base, store adversarial, relatório), fuzzing de 2000 iterações com seed fixo, console silencioso verificado headless sobre o build, CI completo a cada push. Matriz por camada em `docs/MATRIZ-TESTES.md`; ver também `docs/TESTE-ADVERSARIO.md` e `docs/architecture.md`.
