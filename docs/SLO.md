# SLO e recuperação — Jornada Confere — sua escala e seu holerite de dezembro já estão na jornada de 42h?

- **Objetivo:** demonstração/serviço disponível e íntegro; orçamento
  de erro mensal de 1% das verificações de uptime (quando há uptime).
- **Detecção:** workflow de uptime/console do CI; falha abre alerta e
  só fecha com recuperação verificada, nunca por silêncio.
- **Recuperação:** rollback pela release anterior (docs/ROLLBACK.md);
  dado local do usuário não é tocado pela recuperação.
- **Revisão:** SLO e orçamento revistos a cada rotação de especialistas.

## Encerramento gracioso, decisão de 2026-12-28, ESP-10

Não há processo servidor neste produto: a PWA roda no navegador, o artefato é página estática no GitHub Pages e o único servidor do repositório é o de desenvolvimento e checagem visual, que não atende usuário. Por isso não existe sinal de término para drenar, e a célula é N/A nomeado com esta decisão registrada, não ausência muda.

Números próprios: zero conexão de usuário para drenar, zero requisição em voo no lado do projeto e estado do holerite gravado de forma síncrona no armazenamento local a cada edição. Gatilho de revisão: se um dia houver sincronização em nuvem ou API própria, o encerramento gracioso com drenagem entra antes da primeira publicação desse servidor, com prazo declarado aqui.

## Quando chamar uma pessoa (ESP-20, 2026-12-29)

Chama uma pessoa, sem esperar a próxima rotação, o defeito que fizer a
conferência da escala afirmar 42 horas e 2 folgas onde o holerite
mostra outra jornada, ou o inverso, em página já publicada. O critério
junta três condições: urgência, porque a virada de dezembro tem data e
a pessoa decide a escala da semana com o que a tela diz; ação
possível, porque dá para retirar a página do ar ou corrigir o cálculo
e republicar na mesma hora; e impacto visível, porque o erro aparece
para quem confere o próprio salário, não só em registro interno.
Falha de ferramenta de verificação, sem efeito no cálculo exibido,
fica em fila normal e não acorda ninguém.
