# Teste adversário — Jornada Confere

Como um atacante (ou um usuário descuidado) tentaria quebrar este app, e o que segura cada tentativa. Cobertura automatizada em `tests/store-relatorio.test.js`, `tests/validators-regras.test.js` e `scripts/fuzz.mjs` (2000 iterações, seed fixo, no CI).

| Ataque / abuso | Defesa | Evidência |
| --- | --- | --- |
| XSS por valor, rótulo ou JSON importado | DOM só com `textContent`; CSP `script-src 'self'` | teste adversarial; console-check |
| JSON importado com campo adulterado (salário negativo, minutos absurdos, CPF/nome/empresa) | `normalizarAuditoria` valida esquema, descarta campo fora do esquema e rejeita fora da faixa | testes de store |
| Valor absurdo (`1e999`, salário de bilhões) | teto de sanidade de R$ 100 milhões; parse pt-BR estrito | testes de validators |
| Duração hostil (`8:75`, `-2h`, texto) | parse estrito de duração, teto de minutos do mês | testes de validators + fuzz |
| Fazer parâmetro editável parecer regra oficial | base separa `VIRADA` de `PARAMETROS_EDITAVEIS` com rótulo obrigatório | teste de honestidade da base |
| Relatório prometer certeza jurídica | ressalva obrigatória no texto; fuzz reprova relatório sem a ressalva | testes de relatório + fuzz |
| Divisor menor gerando valor-hora menor (conta invertida) | invariante no fuzz: divisor menor ⇒ valor-hora maior | fuzz |
| Total esperado diferente da soma dos períodos | invariante no fuzz + exemplo fechado nos testes | testes de jornada + fuzz |
| Enquadrar o site (clickjacking) | frame-buster em JS (Pages não permite header) | THREAT-MODEL §2.4 |
| Cache do service worker servindo dado de outro usuário | worker só cacheia shell público e assets com hash | THREAT-MODEL §2.5 |
| Dependência maliciosa no install | Socket Firewall + lockfile + trava A36 + cooldown do Dependabot | jobs `socket`/`audit` do CI |
| Segredo commitado por engano | Gitleaks (trava A51) + TruffleHog + push protection | jobs `gitleaks`/`secret-scan` |
| Canário A49 removido em silêncio | `canary-trava.yml` falha se a URL sumir do README/THREAT-MODEL | workflow canary-trava |
