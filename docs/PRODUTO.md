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

## ESP-01 Produto: teste de porta falsa e sensibilidade de preço de Van Westendorp (passada de 28/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem exposição feita, sem amostra coletada e sem demanda, clique ou preço afirmado como fato. As duas práticas desta passada completam as nove do catálogo ESP-01 neste repo.

### Teste de porta falsa

Candidata ainda sem demanda provada: conferência do holerite do mês seguinte à virada, já com a jornada de 42 horas e o divisor novo o mês inteiro. Ponto de entrada real na tela do resultado antes contra depois, junto ao carimbo Confere, A menor ou A maior de dezembro, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem conferiu dezembro partido ao meio quer conferir o primeiro mês inteiro na regra nova sem remontar a conta.
- Limiar de decisão definido antes da exposição: construir só se, na janela registrada, os pedidos de aviso superarem os cliques sem pedido e vierem de conferências com carimbo A menor ou A maior; expostos, cliques e pedidos anotados antes de decidir, sem salário digitado sair do aparelho.
- Clique leva a aviso honesto de que ainda não existe, com pedido de aviso opcional, sem cobrança e sem coleta além do pedido.
- Registro do resultado: hipótese, limiar, expostos, cliques e pedidos anotados nesta seção ao fim da janela; sem exposição feita até 28/12/2026, nenhum número é afirmado e a decisão fica pendente da janela.
- Retirada do artefato: a porta sai do ar ao fim da janela do teste, construída ou não a candidata, sem manter promessa no lugar onde a necessidade aparece.

### Sensibilidade de preço de Van Westendorp

Decisão de preço ainda sem faixa provada. Conceito precificado declarado antes da coleta: versão sindicato e escritório do Jornada Confere, com conferência de vários holerites da mesma escala e relatório do erro clássico do divisor velho. Unidade de cobrança declarada: reais por mês, por posto de conferência. Perfil e tamanho da amostra: sindicato, associação de categoria e escritório que confere holerite de muita gente na virada da jornada; amostra alvo declarada como estimativa de coleta: 20 respondentes desse perfil, sem amostra coletada até 28/12/2026. Fonte: CRAN, pacote pricesensitivitymeter, Van Westendorp Price Sensitivity Meter Analysis.

Quatro perguntas abertas, nesta ordem, sem valor sugerido na pergunta:
1. Barato demais a ponto de duvidar da qualidade: abaixo de que valor mensal por posto você duvidaria que o divisor de cada período é aplicado na data certa da virada?
2. Barato: a partir de que valor a versão pareceria barata diante de conferir holerite por holerite na calculadora?
3. Caro: a partir de que valor ela começaria a parecer cara, mas ainda cogitável durante os meses da transição?
4. Caro demais para considerar: acima de que valor você nem cogitaria pagar e voltaria à conferência manual de cada escala?

- Respostas fora da ordem crescente entre as quatro perguntas são contadas como inválidas, registradas com a contagem e excluídas das curvas por critério declarado antes da coleta, sem correção silenciosa do valor respondido.
- Leitura: curvas acumuladas das quatro respostas sobre a mesma escala de preço; faixa aceitável entre o ponto de barateza marginal e o ponto de encarecimento marginal; ponto de indiferença e ponto ótimo lidos só como referência de percepção, nunca como demanda provada.
- Decisão final cruzada com custo de manter o conceito, margem necessária e teste real de compra antes de qualquer preço virar oferta; percepção de preço sozinha não autoriza cobrar.
- Registro do resultado: conceito, unidade, perfil, tamanho da amostra, respostas inválidas, curvas, os quatro pontos e a decisão tomada anotados nesta seção quando a coleta rodar; sem coleta feita até 28/12/2026, nenhuma faixa é afirmada.

## ESP-01 Produto: análise conjunta de escolha (passada de 30/12/2026)

Decisão que a análise precisa sustentar: definir o pacote de conferência da escala e do holerite na jornada de 42 horas que trabalhador e pequeno empregador escolheriam na virada do divisor. Registro sem número inventado: atributo e nível abaixo são do produto real já descrito neste documento, hipótese aparece como hipótese e nenhum respondente, escolha, demanda ou preço é afirmado como fato. Fonte: Stanford Graduate School of Business, Conjoint Analysis in Marketing Research: A Review of New Developments, Working Paper 1070.

Atributos poucos e independentes, com níveis realistas e concretos:
- conferência: só dezembro partido entre regra velha e nova; dezembro mais o primeiro mês inteiro na jornada nova; os dois mais escala com as 2 folgas conferida semana a semana.
- resultado: carimbo Confere, A menor ou A maior; carimbo mais conta aberta do divisor de 220 para 210; os dois mais texto pronto para perguntar ao empregador.
- acompanhamento: conferência única; lembrete do holerite do mês seguinte; lembrete mais histórico dos meses conferidos no aparelho.
- preço: três níveis em reais por mês por trabalhador ou por empresa pequena, fixados antes da coleta a partir da faixa de percepção quando ela existir, sem valor afirmado nesta seção.

Combinações impossíveis ou proibidas declaradas antes da coleta: perfil que afirme diferença devida sem mostrar a conta do divisor é proibido, assim como nível que envie holerite para servidor sem necessidade declarada. Perfil combinado fora dessas proibições é montado só com os níveis acima, sem nível novo criado na hora da tarefa.

Tarefa de escolha repetida: em cada tarefa, escolher entre três perfis completos da conferência ou nenhum deles, imaginando receber o holerite de dezembro e o do mês seguinte. A opção de nenhum fica sempre visível, porque recusar todos os perfis é resposta real e não erro de coleta. A ordem dos perfis e das tarefas varia entre respondentes para a posição não virar atributo escondido.

- Hipótese declarada antes da coleta: quem confere o próprio holerite valoriza a conta aberta e o texto para perguntar ao empregador acima de guardar histórico de meses.
- Perfil e tamanho da amostra: trabalhador com escala e holerite afetados pela virada e pequeno empregador que monta a escala; amostra alvo declarada como estimativa de coleta: 40 respondentes desse perfil, sem coleta até 30/12/2026.
- Leitura só após a coleta: utilidades parciais estimadas por nível e importância relativa de cada atributo lida pela amplitude entre seus níveis, com a contagem de escolhas de nenhum relatada junto, sem transformar preferência declarada em demanda provada.
- Simulação de preferência só dentro dos níveis testados, nunca extrapolada para nível, preço ou combinação fora da tarefa, e nunca lida como receita ou venda provada.
- Decisão final cruzada com o custo de entregar cada nível escolhido e com teste real de compra ou uso antes de qualquer perfil virar oferta, plano ou preço público.
- Registro do resultado: NÃO executado e sem coleta até 30/12/2026. Quando rodar, atributos, níveis, proibições, tarefas, perfil, tamanho da amostra, utilidades parciais, importâncias relativas, simulações dentro dos níveis testados e decisão tomada serão anotados nesta seção; até lá nenhuma utilidade, importância ou preferência é afirmada.

## ESP-01 Produto: priorização MoSCoW por prazo fixo (passada de 31/12/2026)

Prazo que manda nesta classificação: o marco fechado é o primeiro holerite do mês inteiro na jornada nova, depois de dezembro partido entre regra velha e nova na virada do divisor de 220 para 210, porque é nele que trabalhador e pequeno empregador conferem se a conta fechou. A data é o marco declarado do produto, não promessa a cliente nomeado, e nenhum requisito abaixo inventa usuário, demanda, métrica ou preço. Fonte: Agile Business Consortium, What is MoSCoW Prioritization.

Must Have, só o que sem ele a entrega perde o sentido ou fica ilegal, insegura ou inviável, somando no máximo sessenta por cento do esforço da janela:
- conferência de dezembro partido e do primeiro mês inteiro com a conta do divisor aberta, porque carimbo sem conta aberta não prova diferença nem ausência dela.
- resultado em Confere, A menor ou A maior, sem afirmar valor devido sem mostrar o cálculo, porque afirmar dívida sem prova gera conflito com o empregador e descrédito do produto.
- holerite e escala ficam no aparelho de quem confere, porque documento de salário em servidor sem necessidade é risco desproporcional.

Should Have, importante e esperado, mas a entrega ainda se sustenta sem ele se a janela apertar:
- escala com as folgas conferida semana a semana, porque completa o quadro da jornada, mas o divisor já responde a pergunta do holerite.
- texto pronto para perguntar ao empregador sobre a diferença encontrada, porque transforma conferência em conversa, sem ser a conferência em si.

Could Have, desejável e primeiro a sair, reservado em torno de vinte por cento do esforço como contingência da janela:
- lembrete do holerite do mês seguinte, porque mantém o hábito de conferir, entra se sobrar janela.
- histórico dos meses conferidos guardado no aparelho, porque mostra padrão ao longo do tempo, dispensável no marco da virada.

Won't Have this time, fora desta entrega com exclusão registrada para não voltar de forma informal:
- cálculo de verbas rescisórias ou de horas extras de anos anteriores: exclusão registrada: outro cálculo, outra prova, fora desta janela.
- envio automático de reclamação ao empregador ou a órgão: exclusão registrada: quem decide reclamar é o trabalhador, com a conta na mão.

Apertou até o holerite do mês inteiro, histórico e lembrete saem antes de qualquer corte na conta aberta do divisor: escopo cede, o marco não. Reclassificação só registrada aqui, com motivo, para o item excluído não reaparecer informalmente.

## ESP-01 Produto: pontuação RICE e OKR (passada de 01/01/2027)

Pontuação RICE das iniciativas reais deste produto, na fórmula Reach vezes Impact vezes Confidence dividido por Effort. Reach é alcance estimado por trimestre, Impact segue a escala de 0,25 a 3, Confidence é percentual de confiança na estimativa e Effort é semanas-pessoa. Todos os números são estimativa de planejamento declarada para ordenar o trabalho, nunca métrica de usuário coletada, porque nenhuma telemetria de uso existe hoje neste produto. Fonte do método: Intercom, RICE scoring model.

| Iniciativa | Reach | Impact | Confidence | Effort | RICE | Leitura |
|---|---|---|---|---|---|---|
| texto pronto para perguntar ao empregador sobre a diferença | 700 | 3 | 70% | 1 | 1470 | conta sem conversa não corrige holerite; o texto transforma prova em pergunta |
| escala com as folgas conferida semana a semana | 900 | 2 | 80% | 2 | 720 | folga errada na escala é metade da conferência da jornada nova |
| lembrete do holerite do mês seguinte | 600 | 1 | 80% | 1 | 480 | conferir todo mês vira hábito se o aparelho lembrar na data do pagamento |
| histórico dos meses conferidos guardado no aparelho | 500 | 1 | 90% | 2 | 225 | padrão ao longo dos meses separa erro pontual de erro repetido |
| conferência de hora extra com adicional por período | 550 | 2 | 60% | 3 | 220 | hora extra paga com divisor velho é o erro clássico da virada |

Ordenação resultante: 1º texto pronto para perguntar ao empregador sobre a diferença (1470); 2º escala com as folgas conferida semana a semana (720); 3º lembrete do holerite do mês seguinte (480); 4º histórico dos meses conferidos guardado no aparelho (225); 5º conferência de hora extra com adicional por período (220). Limiar de corte deste ciclo: RICE de pelo menos 352; acima dele a iniciativa entra na fila do ciclo, abaixo espera a próxima rodada de pontuação, sem entrar por entusiasmo informal. Recalcular qualquer número pede registro nesta seção com motivo, para a ordenação não mudar em silêncio.

OKR do ciclo. Objetivo: Trabalhador e pequeno empregador conferindo a jornada nova com a conta aberta, sem expor documento de salário para ninguém.
Resultados-chave: (1) linha de base hoje, conferência de dezembro partido e do mês inteiro entregues, sem escala semana a semana; meta, escala com folgas conferida e resultado em Confere, A menor ou A maior, sem afirmar valor devido sem cálculo mostrado. (2) linha de base hoje, nenhum texto pronto para o empregador; meta, texto gerado no aparelho a partir da diferença encontrada, sem nome, CPF ou empresa exigidos. (3) linha de base hoje, zero iniciativas acima do corte RICE entregues; meta, as duas primeiras da ordenação entregues com CI verde e holerite continuando só no aparelho.
Nenhum KR promete trabalhador atendido ou diferença recuperada: sem coleta, mede-se conferência entregue e privacidade preservada.
