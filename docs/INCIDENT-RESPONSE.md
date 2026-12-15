# Resposta a incidentes — Jornada Confere

## Cenários

1. **Dado da virada errado no ar** (o incidente mais provável e mais danoso): corrigir `src/lib/regras.js` citando a fonte oficial, adicionar/ajustar teste em `tests/validators-regras.test.js`, publicar na mesma passada e registrar no CHANGELOG. Se a fonte era projeção de terceiro, rebaixar o dado a parâmetro editável rotulado até a confirmação aparecer.
2. **Conta errada descoberta** (divisor, arredondamento, semana mista): reproduzir com teste fechado, corrigir, publicar e registrar no CHANGELOG com o exemplo numérico.
3. **Vulnerabilidade no código**: reproduzir com teste, corrigir, publicar, registrar no CHANGELOG sem detalhe explorável até o deploy estar no ar.
4. **Dependência comprometida**: o CI já barra versões conhecidas (trava A36) e o Socket Firewall bloqueia pacote malicioso no install; em incidente, fixar versão limpa ou remover a dependência (são só de desenvolvimento — o site publicado não as carrega).
5. **Site fora do ar**: o uptime horário abre issue; verificar o workflow Deploy Pages e o status do GitHub Pages. O PWA instalado segue funcionando offline.
6. **Segredo vazado**: rotacionar imediatamente (o TruffleHog verifica validade), revogar, e só depois limpar o histórico.
7. **Canário A49 disparou**: alguém acessou a URL plantada no README/THREAT-MODEL — tratar como sinal de varredura/cópia do repo, revisar acessos e registrar data/hora do alerta; nunca acessar a URL do canário para "testar".

## Contato

victorduarterabelo@gmail.com ou private vulnerability reporting do GitHub. Ver [SECURITY.md](../SECURITY.md).
