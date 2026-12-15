// relatorio.js — relatório contestável em texto puro.
//
// O relatório mostra a conta passo a passo, declara a fonte e os
// parâmetros editáveis usados, e termina com um modelo educado de
// pedido de conferência ao RH. Ele NUNCA afirma certeza jurídica:
// é uma simulação educativa para a pessoa conferir e perguntar.
import { formatarBRL, formatarDataBR, formatarMinutos } from './jornada.js';
import { VIRADA } from './regras.js';

const VEREDITO_TEXTO = {
  confere: 'CONFERE (dentro da tolerância de arredondamento informada)',
  'a-menor': 'A MENOR — o valor pago informado ficou abaixo do esperado nesta simulação',
  'a-maior': 'A MAIOR — o valor pago informado ficou acima do esperado nesta simulação',
  'sem-pago': 'SEM VALOR PAGO INFORMADO — só o esperado foi calculado',
};

export function gerarRelatorioTexto(entrada, auditoria) {
  if (!entrada || !auditoria) return '';
  const linhas = [];
  linhas.push('JORNADA CONFERE — conferência de escala/holerite na virada de jornada');
  linhas.push(`Virada considerada: ${formatarDataBR(entrada.viradaISO)} `
    + `(jornada de ${VIRADA.jornadaSemanalNovaHoras}h semanais, ${VIRADA.folgasSemanaNova} folgas, `
    + `divisor ${entrada.divisorAntes} → ${entrada.divisorDepois})`);
  linhas.push(`Fonte declarada: ${VIRADA.fonte}`);
  linhas.push(VIRADA.avisoFonte);
  linhas.push('');
  linhas.push('PARÂMETROS USADOS (todos editáveis no app — confira os seus)');
  linhas.push(`- Salário base mensal informado: ${formatarBRL(entrada.salarioCentavos)}`);
  linhas.push(`- Divisor antes da virada: ${entrada.divisorAntes} | depois: ${entrada.divisorDepois}`);
  linhas.push(`- Adicional de hora extra informado: ${entrada.adicionalPct}% (editável — confira a convenção)`);
  linhas.push(`- Horas extras antes da virada: ${formatarMinutos(entrada.minutosAntes)}`);
  linhas.push(`- Horas extras a partir da virada: ${formatarMinutos(entrada.minutosDepois)}`);
  linhas.push('');
  linhas.push('CONTA PASSO A PASSO');
  linhas.push(`- Valor-hora antes: ${formatarBRL(entrada.salarioCentavos)} ÷ ${entrada.divisorAntes} `
    + `= ${formatarBRL(auditoria.valorHoraAntesCentavos)}`);
  linhas.push(`- Valor-hora depois: ${formatarBRL(entrada.salarioCentavos)} ÷ ${entrada.divisorDepois} `
    + `= ${formatarBRL(auditoria.valorHoraDepoisCentavos)} `
    + `(variação de ${auditoria.variacaoValorHoraPct.toFixed(2).replace('.', ',')}%)`);
  linhas.push(`- Hora extra antes: ${formatarBRL(auditoria.valorHoraExtraAntesCentavos)} `
    + `× ${formatarMinutos(entrada.minutosAntes)} = ${formatarBRL(auditoria.esperadoAntesCentavos)}`);
  linhas.push(`- Hora extra depois: ${formatarBRL(auditoria.valorHoraExtraDepoisCentavos)} `
    + `× ${formatarMinutos(entrada.minutosDepois)} = ${formatarBRL(auditoria.esperadoDepoisCentavos)}`);
  linhas.push(`- Total esperado de horas extras: ${formatarBRL(auditoria.esperadoTotalCentavos)}`);
  if (auditoria.pagoTotalCentavos !== null) {
    linhas.push(`- Total pago informado no holerite: ${formatarBRL(auditoria.pagoTotalCentavos)}`);
    linhas.push(`- Diferença (pago − esperado): ${formatarBRL(auditoria.diferencaCentavos)}`);
  }
  linhas.push(`- Se o período novo fosse pago com o divisor antigo (${entrada.divisorAntes}), `
    + `o esperado depois seria ${formatarBRL(auditoria.esperadoDepoisDivisorVelhoCentavos)} `
    + `em vez de ${formatarBRL(auditoria.esperadoDepoisCentavos)}.`);
  linhas.push('');
  linhas.push(`RESULTADO DA SIMULAÇÃO: ${VEREDITO_TEXTO[auditoria.veredito] ?? auditoria.veredito}`);
  linhas.push('');
  linhas.push('LIMITES DESTA CONFERÊNCIA');
  linhas.push('- Simulação educativa, sem certeza jurídica. Não considera DSR sobre horas extras, '
    + 'adicional noturno, banco de horas, faltas, atrasos nem verbas da sua convenção coletiva, '
    + 'salvo se você os somar manualmente aos valores informados.');
  linhas.push('- Confira o texto oficial da regra, a convenção coletiva da categoria e o espelho de ponto.');
  linhas.push('');
  linhas.push('MODELO DE PEDIDO DE CONFERÊNCIA (edite antes de enviar)');
  linhas.push('Olá, tudo bem? Conferi meu holerite de dezembro separando o período antes e depois '
    + `de ${formatarDataBR(entrada.viradaISO)} e encontrei uma diferença de `
    + `${auditoria.diferencaCentavos === null ? '[valor]' : formatarBRL(Math.abs(auditoria.diferencaCentavos))} `
    + 'nas horas extras em relação à minha simulação (divisor '
    + `${entrada.divisorAntes} antes e ${entrada.divisorDepois} depois). `
    + 'Vocês podem me mostrar a memória de cálculo das rubricas de hora extra desse mês? Obrigado(a).');
  return linhas.join('\n');
}
