# Produto — Jornada Confere — sua escala e seu holerite de dezembro já estão na jornada de 42h?

Confira a virada da jornada para 42h semanais com 2 folgas em 16/12/2026: divisor 220 → 210, hora extra antes/depois, escala de dezembro e relatório contestável — PWA offline em pt-BR, tudo local, simulação educativa.

## Persona
Quem sente a dor que este projeto resolve, no contexto de uso real
descrito no README. Sem persona inventada além do uso documentado.

## Métrica de sucesso
A tarefa principal conclui sem erro e sem vazamento: suíte verde,
console limpo, demonstração abrindo e fluxo principal executável de
ponta a ponta por um usuário novo seguindo o "Como usar".

## Critérios de aceite
- Fluxo principal funciona como documentado, com estados de erro claros.
- Nenhum dado sai do dispositivo/serviço sem necessidade declarada
  (ver PRIVACY.md quando aplicável).
- Acessível por teclado, com foco visível e movimento reduzido.
- Regressão coberta por teste automatizado no CI.

## ESP-01 Produto: feature toggles com ciclo de vida (2026-12-25)

Nenhum toggle de experimento ativo hoje, sem hipótese de experimento ligada e sem métrica de guarda coletada. Todo toggle novo nasce registrado com tipo (release, experimento, operação com kill switch ou permissão), dono, prazo de remoção e teste nos dois estados antes de ligar. Experimento só liga com hipótese e métrica de guarda escritas antes. Fonte: Hodgson e Fowler, Feature Toggles, martinfowler.com.

Toggle candidato nomeado: regra nova de jornada ou divisor, tipo release, dono mantenedor, remoção após virar parâmetro padrão datado, teste nos dois estados (regra anterior e nova). Kill switch de operação: voltar ao parâmetro rotulado como editável se a regra for suspensa.

## ESP-01 Produto: árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): conferências de holerite e escala de dezembro na virada para 42 horas concluídas com a conta exposta, definição registrada sem telemetria coletada hoje e medição apenas local quando houver.

Oportunidades a partir da dor real:
- jornada cai para 42 horas com 2 folgas em 16/12/2026 e o divisor muda de 220 para 210 no meio do mês
- erro clássico é pagar o período novo ainda com o divisor velho
- dezembro partido ao meio mistura regra antiga e nova na mesma escala
- trabalhador não tem memória de cálculo para contestar sem expor nome, CPF ou empresa

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| PWA offline com holerite antes e depois, escala clicável de dezembro e relatório contestável com modelo de pedido ao RH | adotada | audita os dois lados sem coletar dado pessoal |
| calculadora de valor hora de um período só | descartada | esconde justamente o mês partido e o divisor velho |
| consulta automática ao sistema da empresa | descartada | exigiria credencial e dado pessoal para conta que o aparelho faz |
| parecer jurídico automático sobre a escala | descartada | simulação educativa não pode virar certeza jurídica |

Hipótese: expor a conta do erro clássico ao lado do esperado faz o trabalhador entender o carimbo A menor. Teste de suposição: pessoa confere o exemplo e explica a troca do divisor; limiar hipotético de citar 220 contra 210 sem ajuda. Sem amostra coletada.

## ESP-01 Produto: Kano (hipótese, sem amostra)

Classificação hipotética de produto, sem questionário aplicado, sem par funcional e disfuncional coletado e sem coeficiente inventado. Regra de decisão: funcionalidade da classe obrigatória incompleta reprova o lançamento; item das classes indiferente e reversa só permanece ou é recusado com a justificativa registrada na tabela. Fonte: Kano, Seraku, Takahashi e Tsuji, Attractive Quality and Must-Be Quality, 1984.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| divisor de cada período aplicado ao período certo, com a conta do erro clássico exposta | obrigatória | é o erro que o produto existe para revelar |
| parâmetro editável rotulado, nunca como regra oficial | obrigatória | adicional e jornada anterior não podem virar lei na tela |
| escala de dezembro clicável com limite por semana e 2 folgas | desempenho | mais semanas conferidas, menos dúvida na escala |
| relatório passo a passo com fonte e parâmetros usados | desempenho | contestar com memória é melhor que contestar com impressão |
| modelo educado de pedido da memória de cálculo ao RH | atrativa | transforma dúvida em pedido pronto para copiar |
| PWA offline sem nome, CPF ou empresa | atrativa | confere sem se expor |
| impressão e download do relatório | indiferente | útil para guardar; mantidos por custo baixo |
| tolerância de arredondamento editável | indiferente | ajuste fino; justificado como parâmetro rotulado |
| promessa de certeza jurídica sobre o holerite | reversa | simulação viraria parecer falso; recusada |
| envio automático da contestação ao RH | reversa | exigiria identidade e responsabilidade que o produto não tem; recusado |

## ESP-01 Produto: CD3 (custo de atraso dividido pela duração)

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto (unidade relativa de 1 a 10), sem dado financeiro medido. Duração até resultado utilizável em semanas. Fila ordenada da maior para a menor razão, com recálculo quando escopo ou prazo mudar. Fonte: Donald G. Reinertsen, The Principles of Product Development Flow, 2009.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas) | CD3 |
|---|---:|---:|---:|
| exemplo guiado do mês partido com divisor velho e novo | 9 | 1 | 9,00 |
| aviso para conferir convenção coletiva junto ao resultado | 8 | 1 | 8,00 |
| revisão de parâmetros a cada regra nova confirmada | 10 | 2 | 5,00 |
| escala de janeiro já inteira na regra nova | 7 | 2 | 3,50 |
| comparativo de hora extra com adicional diferente | 5 | 2 | 2,50 |

## ESP-01 Produto: pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas, escritas antes da discussão, agrupadas e convertidas em mitigação, sinal de alerta precoce ou decisão registrada com dono. Fonte: Gary Klein, Performing a Project Premortem, Harvard Business Review, setembro de 2007.

- Causa: trabalhador trata a simulação como parecer e contesta valor errado. Resposta: mitigação: simulação educativa declarada e limites honestos na tela; dono: mantenedor.
- Causa: convenção coletiva tem regra própria e o resultado não vale para aquela categoria. Resposta: mitigação: aviso de conferir a convenção junto ao carimbo; dono: mantenedor.
- Causa: semana que cruza a virada é lida como regra oficial. Resposta: mitigação: limite ponderado rotulado como estimativa; dono: mantenedor.
- Causa: DSR, adicional noturno e banco de horas fora da conta geram diferença não explicada. Resposta: mitigação: lista do que não entra, para somar manualmente; dono: mantenedor.
- Causa: fonte da virada é contestada e o produto perde confiança. Resposta: sinal precoce: fonte declarada com data; decisão: atualizar quando houver texto oficial novo; dono: mantenedor.

## ESP-01 Produto: mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e por evidência observável. Opinião sem observação conta como ausência de evidência. O quadrante importante e sem evidência é testado primeiro, e a decisão de perseverar, pivotar ou encerrar fica registrada com o resultado do teste quando ele rodar. Fonte: David J. Bland e Alexander Osterwalder, Testing Business Ideas, Strategyzer.

| Suposição | Tipo | Importância | Evidência observável | Teste | Decisão registrada |
|---|---|---|---|---|---|
| trabalhador quer conferir holerite e escala sem se expor | desejabilidade | alta | sem evidência observável | teste do quadrante importante sem evidência: conferir o exemplo e explicar a troca do divisor | perseverar se citar 220 contra 210; pivotar a explicação se não citar |
| regra da virada é confirmável em fonte declarada | factibilidade | alta | parcial, fonte declarada da pauta aprovada em 13/12/2026 | revisar quando houver texto oficial novo | perseverar rotulando parâmetro e estimativa |
| PWA gratuito offline sustenta manutenção sem receita | viabilidade | média | sem evidência observável | medir esforço de revisão a cada virada de regra | perseverar enquanto couber em uma passada |
| modelo de pedido ao RH é usado sem medo de retaliação | desejabilidade | média | sem evidência observável | teste de leitura do modelo por trabalhador de exemplo | pivotar o tom se soar como acusação |

## ESP-01 Produto: mapa de impacto

Objetivo mensurável: toda conferência com divisor do período certo, parâmetro rotulado e limites declarados, sem dado pessoal coletado, conferida no fluxo offline. Sem entrega órfã de objetivo, ator e impacto. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento. Fonte: Gojko Adzic, Impact Mapping, gojko.net.

| Ator | Impacto (mudança de comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| trabalhador | confere holerite e escala e pede a memória de cálculo com a conta na mão | holerite antes e depois com relatório contestável | suposição testável: ele explica a troca do divisor sem ajuda |
| RH da empresa | recebe pedido educado de memória em vez de acusação genérica | modelo de pedido pronto para copiar | suposição testável: o pedido cita período e divisor |
| mantenedor | atualiza parâmetros só com regra confirmada | parâmetros editáveis e rotulados | suposição testável: parâmetro nunca aparece como regra oficial |
| sindicato ou advogado | recebe caso já organizado quando a simulação não basta | relatório com fonte, parâmetros e limites | suposição testável: o relatório declara o que não considera |
