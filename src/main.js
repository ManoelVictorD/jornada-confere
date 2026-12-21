// main.js — interface do Jornada Confere.
// DOM construído só com textContent/createElement: dado do usuário
// nunca vira HTML (baseline A7/XSS). Sem dependência de runtime.
import {
  analisarEscalaMes, auditarHolerite, formatarBRL, formatarDataBR, formatarMinutos,
} from './lib/jornada.js';
import { VIRADA } from './lib/regras.js';
import { gerarRelatorioTexto } from './lib/relatorio.js';
import { carregar, exportarJSON, importarJSON, salvar } from './lib/store.js';
import {
  parseData, parseDivisor, parseDuracaoMinutos, parsePercentual, parseValorCentavos,
} from './lib/validators.js';

const app = document.getElementById('app');
const toast = document.getElementById('toast');
let toastTimer = null;
function avisar(texto) {
  toast.textContent = texto;
  toast.classList.add('visivel');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visivel'), 3200);
}

function el(tag, classe, texto) {
  const node = document.createElement(tag);
  if (classe) node.className = classe;
  if (texto !== undefined) node.textContent = texto;
  return node;
}

function tabelaRolavel(tabela, rotulo, classe) {
  const wrap = el('div', 'tabela-rolagem' + (classe ? ' ' + classe : ''));
  wrap.tabIndex = 0; wrap.setAttribute('role', 'region'); wrap.setAttribute('aria-label', rotulo);
  wrap.appendChild(tabela); return wrap;
}

function campo(rotulo, nota, input) {
  const label = el('label', 'campo', rotulo);
  label.appendChild(input);
  if (nota) label.appendChild(el('small', null, nota));
  return label;
}

function entradaTexto(valor, inputMode = 'decimal') {
  const input = document.createElement('input');
  input.type = 'text';
  input.value = valor;
  input.inputMode = inputMode;
  input.autocomplete = 'off';
  return input;
}

// Estado da escala: folgas de dezembro/2026 (sáb/dom por padrão).
const ANO = 2026;
const MES = 12;
const folgas = new Set();
for (let dia = 1; dia <= 31; dia += 1) {
  const dow = new Date(Date.UTC(ANO, MES - 1, dia)).getUTCDay();
  if (dow === 0 || dow === 6) folgas.add(`2026-12-${String(dia).padStart(2, '0')}`);
}

let ultimaEntrada = null;
let ultimaAuditoria = null;

// ---------- Hero ----------
const hero = el('div', 'hero');
hero.appendChild(el('p', 'kicker', 'Virada de jornada • dezembro de 2026'));
hero.appendChild(el('h1', null, 'Sua escala e seu holerite de dezembro já estão na jornada de 42h?'));
hero.appendChild(el('p', null,
  'A jornada cai para 42h semanais com 2 folgas a partir de 16/12/2026 e o divisor do salário '
  + 'muda de 220 para 210. Dezembro é o mês da virada: metade na regra antiga, metade na nova. '
  + 'Confira aqui, separando antes e depois, se a hora extra e a escala acompanharam — '
  + 'e gere um relatório com a conta passo a passo para pedir a memória de cálculo. '
  + 'Tudo local, grátis e sem cadastro. É uma simulação educativa, sem certeza jurídica.'));
const faixa = el('div', 'virada-faixa');
for (const [numero, texto] of [
  ['42h', 'jornada semanal nova, a partir de 16/12/2026'],
  ['2 folgas', 'por semana na regra nova'],
  ['220 → 210', 'divisor do salário: o valor-hora sobe na virada'],
  ['8h24', 'média por dia em 5 dias de trabalho (editável)'],
]) {
  const card = el('div', 'virada-card');
  card.appendChild(el('strong', null, numero));
  card.appendChild(el('span', null, texto));
  faixa.appendChild(card);
}
hero.appendChild(faixa);
app.appendChild(hero);

// ---------- Holerite ----------
const secHolerite = el('section', 'bloco');
secHolerite.id = 'holerite';
secHolerite.appendChild(el('h2', null, '1. Conferir o holerite (antes × depois de 16/12)'));
secHolerite.appendChild(el('p', null,
  'Informe o salário base e as horas extras de cada período. Se souber quanto foi pago em cada '
  + 'período, informe também: o erro clássico de dezembro é pagar o período novo ainda com o '
  + 'divisor antigo (220), e ele aparece aqui na hora. Os valores abaixo são um exemplo — troque pelos seus.'));

const inSalario = entradaTexto('3.000,00');
const inVirada = document.createElement('input');
inVirada.type = 'date';
inVirada.value = VIRADA.dataISO;
const inDivisorAntes = entradaTexto(String(VIRADA.divisorAntes), 'numeric');
const inDivisorDepois = entradaTexto(String(VIRADA.divisorDepois), 'numeric');
const inAdicional = entradaTexto('50');
const inHeAntes = entradaTexto('6h00', 'text');
const inHeDepois = entradaTexto('4h00', 'text');
const inPagoAntes = entradaTexto('122,73');
const inPagoDepois = entradaTexto('81,82');

const gradeHolerite = el('div', 'grade');
gradeHolerite.append(
  campo('Salário base mensal (R$)', 'O salário do contrato, sem adicionais.', inSalario),
  campo('Data da virada', 'Dado da pauta: 16/12/2026. Editável se a sua categoria tiver outra data.', inVirada),
  campo('Divisor antes da virada', 'Dado da pauta: 220. Editável.', inDivisorAntes),
  campo('Divisor depois da virada', 'Dado da pauta: 210. Editável.', inDivisorDepois),
  campo('Adicional de hora extra (%)', 'Editável — confira o percentual da sua convenção coletiva.', inAdicional),
  campo('Horas extras antes da virada', 'Ex.: 6h00, 6:30 ou 6,5.', inHeAntes),
  campo('Horas extras a partir da virada', 'Ex.: 4h00, 4:30 ou 4,5.', inHeDepois),
  campo('Pago de hora extra — antes (R$)', 'Opcional. No exemplo, 6h pagas certo com o divisor 220.', inPagoAntes),
  campo('Pago de hora extra — depois (R$)', 'Opcional. No exemplo, 4h pagas com o divisor velho — veja o carimbo.', inPagoDepois),
);
secHolerite.appendChild(gradeHolerite);
const resultadoHolerite = el('div');
secHolerite.appendChild(resultadoHolerite);
const acoesHolerite = el('div', 'acoes');
const btnSalvar = el('button', null, 'Salvar conferência');
const btnExemplo = el('button', 'secundario', 'Restaurar exemplo');
acoesHolerite.append(btnSalvar, btnExemplo);
secHolerite.appendChild(acoesHolerite);
app.appendChild(secHolerite);

function lerEntrada() {
  const salarioCentavos = parseValorCentavos(inSalario.value);
  const viradaISO = parseData(inVirada.value);
  const divisorAntes = parseDivisor(inDivisorAntes.value);
  const divisorDepois = parseDivisor(inDivisorDepois.value);
  const adicionalPct = parsePercentual(inAdicional.value);
  const minutosAntes = parseDuracaoMinutos(inHeAntes.value);
  const minutosDepois = parseDuracaoMinutos(inHeDepois.value);
  const pagoAntesCentavos = inPagoAntes.value.trim() === ''
    ? null : parseValorCentavos(inPagoAntes.value, { permitirZero: true });
  const pagoDepoisCentavos = inPagoDepois.value.trim() === ''
    ? null : parseValorCentavos(inPagoDepois.value, { permitirZero: true });
  if ([salarioCentavos, viradaISO, divisorAntes, divisorDepois, adicionalPct,
    minutosAntes, minutosDepois].some((v) => v === null)) return null;
  if ((inPagoAntes.value.trim() !== '' && pagoAntesCentavos === null)
    || (inPagoDepois.value.trim() !== '' && pagoDepoisCentavos === null)) return null;
  return {
    salarioCentavos, viradaISO, divisorAntes, divisorDepois, adicionalPct,
    minutosAntes, minutosDepois, pagoAntesCentavos, pagoDepoisCentavos,
  };
}

const CARIMBO = {
  confere: 'Confere',
  'a-menor': 'A menor',
  'a-maior': 'A maior',
  'sem-pago': 'Só o esperado',
};

function linhaConta(tabela, rotulo, valor, classe) {
  const tr = el('tr', classe);
  tr.appendChild(el('td', null, rotulo));
  tr.appendChild(el('td', 'num', valor));
  tabela.appendChild(tr);
}

function atualizarHolerite() {
  resultadoHolerite.replaceChildren();
  const entrada = lerEntrada();
  if (!entrada) {
    ultimaEntrada = null;
    ultimaAuditoria = null;
    resultadoHolerite.appendChild(el('p', 'erro',
      'Confira os campos: salário, divisores, adicional e horas precisam ser números válidos.'));
    atualizarRelatorio();
    return;
  }
  const auditoria = auditarHolerite(entrada);
  ultimaEntrada = entrada;
  ultimaAuditoria = auditoria;
  if (!auditoria) {
    resultadoHolerite.appendChild(el('p', 'erro', 'Não foi possível calcular com esses valores.'));
    atualizarRelatorio();
    return;
  }
  const carimbo = el('span', `carimbo ${auditoria.veredito}`, CARIMBO[auditoria.veredito]);
  resultadoHolerite.appendChild(carimbo);
  if (auditoria.veredito === 'a-menor') {
    resultadoHolerite.appendChild(el('p', null,
      `Faltam ${formatarBRL(Math.abs(auditoria.diferencaCentavos))} nesta simulação. `
      + 'Confira se o período a partir da virada não foi pago com o divisor antigo — '
      + `com o divisor ${entrada.divisorAntes}, o período novo daria `
      + `${formatarBRL(auditoria.esperadoDepoisDivisorVelhoCentavos)} em vez de `
      + `${formatarBRL(auditoria.esperadoDepoisCentavos)}.`));
  } else if (auditoria.veredito === 'confere') {
    resultadoHolerite.appendChild(el('p', null,
      'O valor pago informado bate com o esperado nesta simulação (dentro da tolerância de arredondamento).'));
  } else if (auditoria.veredito === 'a-maior') {
    resultadoHolerite.appendChild(el('p', null,
      `O pago informado ficou ${formatarBRL(auditoria.diferencaCentavos)} acima do esperado. `
      + 'Pode ser DSR, adicional noturno ou outra verba somada na rubrica — confira a memória de cálculo.'));
  } else {
    resultadoHolerite.appendChild(el('p', null,
      'Informe quanto foi pago em cada período para ver o carimbo de conferência.'));
  }
  const tabela = el('table', 'contas');
  const cab = el('tr');
  cab.appendChild(el('th', null, 'Conta'));
  cab.appendChild(el('th', 'num', 'Valor'));
  tabela.appendChild(cab);
  linhaConta(tabela, `Valor-hora antes (${formatarBRL(entrada.salarioCentavos)} ÷ ${entrada.divisorAntes})`,
    formatarBRL(auditoria.valorHoraAntesCentavos));
  linhaConta(tabela, `Valor-hora depois (${formatarBRL(entrada.salarioCentavos)} ÷ ${entrada.divisorDepois})`,
    `${formatarBRL(auditoria.valorHoraDepoisCentavos)} (+${auditoria.variacaoValorHoraPct.toFixed(2).replace('.', ',')}%)`);
  linhaConta(tabela, `Hora extra antes: ${formatarBRL(auditoria.valorHoraExtraAntesCentavos)} × ${formatarMinutos(entrada.minutosAntes)}`,
    formatarBRL(auditoria.esperadoAntesCentavos));
  linhaConta(tabela, `Hora extra depois: ${formatarBRL(auditoria.valorHoraExtraDepoisCentavos)} × ${formatarMinutos(entrada.minutosDepois)}`,
    formatarBRL(auditoria.esperadoDepoisCentavos));
  linhaConta(tabela, 'Total esperado de horas extras', formatarBRL(auditoria.esperadoTotalCentavos), 'total');
  if (auditoria.pagoTotalCentavos !== null) {
    linhaConta(tabela, 'Total pago informado', formatarBRL(auditoria.pagoTotalCentavos));
    linhaConta(tabela, 'Diferença (pago − esperado)', formatarBRL(auditoria.diferencaCentavos), 'total');
  }
  resultadoHolerite.appendChild(tabelaRolavel(tabela, 'Tabela de contas da jornada'));
  atualizarRelatorio();
}

for (const input of [inSalario, inVirada, inDivisorAntes, inDivisorDepois, inAdicional,
  inHeAntes, inHeDepois, inPagoAntes, inPagoDepois]) {
  input.addEventListener('input', atualizarHolerite);
}
btnExemplo.addEventListener('click', () => {
  inSalario.value = '3.000,00';
  inVirada.value = VIRADA.dataISO;
  inDivisorAntes.value = String(VIRADA.divisorAntes);
  inDivisorDepois.value = String(VIRADA.divisorDepois);
  inAdicional.value = '50';
  inHeAntes.value = '6h00';
  inHeDepois.value = '4h00';
  inPagoAntes.value = '122,73';
  inPagoDepois.value = '81,82';
  atualizarHolerite();
  avisar('Exemplo restaurado.');
});

// ---------- Escala ----------
const secEscala = el('section', 'bloco');
secEscala.id = 'escala';
secEscala.appendChild(el('h2', null, '2. Conferir a escala de dezembro de 2026'));
secEscala.appendChild(el('p', null,
  'Toque nos dias para marcar ou desmarcar folga. Dias com borda violeta já estão na regra nova '
  + '(a partir de 16/12). A conferência compara cada semana (segunda a domingo) com o limite '
  + 'da regra do período e com as 2 folgas — semana que cruza a virada usa limite ponderado, '
  + 'rotulado como estimativa.'));
const inHorasDia = entradaTexto('8h24', 'text');
const inJornadaAntes = entradaTexto('44');
const gradeEscala = el('div', 'grade');
gradeEscala.append(
  campo('Horas por dia trabalhado', 'Editável — 8h24 é a média de 42h em 5 dias.', inHorasDia),
  campo('Jornada semanal anterior (horas)', 'Editável — a pauta só traz o divisor anterior (220).', inJornadaAntes),
);
secEscala.appendChild(gradeEscala);
const calendario = el('div', 'calendario');
calendario.setAttribute('role', 'group');
calendario.setAttribute('aria-label', 'Calendário de dezembro de 2026 — toque para marcar folga');
secEscala.appendChild(calendario);
const legenda = el('div', 'legenda');
legenda.append(
  el('span', null, 'Verde = folga marcada'),
  el('span', null, 'Borda violeta = regra nova (16/12 em diante)'),
  el('span', null, 'Toque de novo para desmarcar'),
);
secEscala.appendChild(legenda);
const resultadoEscala = el('div');
secEscala.appendChild(resultadoEscala);
app.appendChild(secEscala);

function atualizarEscala() {
  calendario.replaceChildren();
  for (const nome of ['seg', 'ter', 'qua', 'qui', 'sex', 'sáb', 'dom']) {
    calendario.appendChild(el('div', 'cab', nome));
  }
  const primeiroDow = (new Date(Date.UTC(ANO, MES - 1, 1)).getUTCDay() + 6) % 7;
  for (let i = 0; i < primeiroDow; i += 1) calendario.appendChild(el('div', 'dia vazio'));
  const viradaISO = parseData(inVirada.value) ?? VIRADA.dataISO;
  for (let dia = 1; dia <= 31; dia += 1) {
    const iso = `2026-12-${String(dia).padStart(2, '0')}`;
    const ehFolga = folgas.has(iso);
    const botao = el('button', `dia${iso >= viradaISO ? ' depois' : ''}${ehFolga ? ' folga' : ''}`);
    botao.type = 'button';
    botao.setAttribute('aria-pressed', String(ehFolga));
    const rotuloDia = ehFolga ? 'folga' : (iso >= viradaISO ? '42h' : 'antes');
    // Label-in-name (WCAG 2.5.3): nome acessível começa pelo texto visível.
    botao.setAttribute('aria-label', `${dia} ${rotuloDia}, ${dia} de dezembro de 2026${ehFolga ? ', folga marcada' : ''}`);
    botao.appendChild(document.createTextNode(`${dia} `));
    botao.appendChild(el('small', null, rotuloDia));
    botao.addEventListener('click', () => {
      if (folgas.has(iso)) folgas.delete(iso); else folgas.add(iso);
      atualizarEscala();
    });
    calendario.appendChild(botao);
  }

  resultadoEscala.replaceChildren();
  const minutosPorDia = parseDuracaoMinutos(inHorasDia.value);
  const jornadaAntes = parsePercentual(inJornadaAntes.value);
  if (minutosPorDia === null || minutosPorDia === 0 || jornadaAntes === null || jornadaAntes === 0) {
    resultadoEscala.appendChild(el('p', 'erro', 'Informe horas por dia e jornada anterior válidas.'));
    return;
  }
  const analise = analisarEscalaMes({
    ano: ANO,
    mes: MES,
    viradaISO,
    folgasISO: [...folgas],
    minutosPorDia,
    limiteAntesMin: Math.round(jornadaAntes * 60),
    limiteDepoisMin: VIRADA.jornadaSemanalNovaHoras * 60,
    folgasMinimas: VIRADA.folgasSemanaNova,
  });
  if (!analise) return;
  resultadoEscala.appendChild(el('p', null,
    `Dezembro/2026: ${analise.diasAntes} dias antes da virada e ${analise.diasDepois} a partir dela. `
    + `Total marcado: ${formatarMinutos(analise.totalMinutos)} trabalhadas e ${analise.totalFolgas} folgas. `
    + (analise.semanasAcima === 0
      ? 'Nenhuma semana acima do limite nesta simulação.'
      : `${analise.semanasAcima} semana(s) acima do limite ou com folga faltando — veja a tabela.`)));
  const tabela = el('table', 'contas');
  const cab = el('tr');
  for (const titulo of ['Semana', 'Trabalhado', 'Limite', 'Folgas', 'Resultado']) {
    cab.appendChild(el('th', titulo === 'Trabalhado' || titulo === 'Limite' ? 'num' : null, titulo));
  }
  tabela.appendChild(cab);
  for (const semana of analise.semanas) {
    const tr = el('tr');
    tr.appendChild(el('td', null,
      `${formatarDataBR(semana.inicioISO)} a ${formatarDataBR(semana.fimISO)}`
      + `${semana.mista ? ' (mista — estimativa)' : ''}${semana.parcial ? ' (parcial)' : ''}`));
    tr.appendChild(el('td', 'num', formatarMinutos(semana.minutos)));
    tr.appendChild(el('td', 'num', formatarMinutos(semana.limiteMin)));
    tr.appendChild(el('td', null, String(semana.folgas)));
    tr.appendChild(el('td', null, semana.veredito === 'confere'
      ? 'Confere'
      : `Acima: +${formatarMinutos(semana.excessoMin)}`
        + (semana.folgasFaltantes > 0 ? `, faltam ${semana.folgasFaltantes} folga(s)` : '')));
    tabela.appendChild(tr);
  }
  resultadoEscala.appendChild(tabelaRolavel(tabela, 'Tabela de semanas da escala de dezembro', 'tabela-semanas'));
}
inHorasDia.addEventListener('input', atualizarEscala);
inJornadaAntes.addEventListener('input', atualizarEscala);
inVirada.addEventListener('input', atualizarEscala);

// ---------- Relatório ----------
const secRelatorio = el('section', 'bloco');
secRelatorio.id = 'relatorio';
secRelatorio.appendChild(el('h2', null, '3. Relatório para contestar (com a conta passo a passo)'));
secRelatorio.appendChild(el('p', null,
  'Copie, imprima ou baixe o relatório. Ele declara a fonte, os parâmetros editáveis usados e os '
  + 'limites da simulação, e traz um modelo educado de pedido da memória de cálculo ao RH.'));
const preRelatorio = el('pre', 'relatorio');
preRelatorio.tabIndex = 0;
preRelatorio.setAttribute('aria-label', 'Relatório da jornada, região rolável');
secRelatorio.appendChild(preRelatorio);
const acoesRelatorio = el('div', 'acoes');
const btnCopiar = el('button', null, 'Copiar relatório');
const btnImprimir = el('button', 'secundario', 'Imprimir');
const btnBaixar = el('button', 'secundario', 'Baixar .txt');
acoesRelatorio.append(btnCopiar, btnImprimir, btnBaixar);
secRelatorio.appendChild(acoesRelatorio);
app.appendChild(secRelatorio);

function atualizarRelatorio() {
  preRelatorio.textContent = ultimaEntrada && ultimaAuditoria
    ? gerarRelatorioTexto(ultimaEntrada, ultimaAuditoria)
    : 'Preencha a conferência do holerite para gerar o relatório.';
}
btnCopiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(preRelatorio.textContent);
    avisar('Relatório copiado.');
  } catch {
    avisar('Não foi possível copiar automaticamente — selecione o texto do relatório.');
  }
});
btnImprimir.addEventListener('click', () => window.print());
btnBaixar.addEventListener('click', () => {
  const blob = new Blob([preRelatorio.textContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'jornada-confere-relatorio.txt';
  a.click();
  URL.revokeObjectURL(url);
});

// ---------- Salvas ----------
const secSalvas = el('section', 'bloco');
secSalvas.id = 'salvas';
secSalvas.appendChild(el('h2', null, 'Conferências salvas neste aparelho'));
secSalvas.appendChild(el('p', null,
  'Ficam só no seu navegador (sem nome, CPF ou empresa). Exporte em JSON para guardar ou levar '
  + 'para outro aparelho.'));
const listaSalvas = el('div');
secSalvas.appendChild(listaSalvas);
const acoesSalvas = el('div', 'acoes');
const btnExportar = el('button', 'secundario', 'Exportar JSON');
const btnImportar = el('button', 'secundario', 'Importar JSON');
const inputArquivo = document.createElement('input');
inputArquivo.type = 'file';
inputArquivo.accept = 'application/json,.json';
inputArquivo.hidden = true;
acoesSalvas.append(btnExportar, btnImportar, inputArquivo);
secSalvas.appendChild(acoesSalvas);
app.appendChild(secSalvas);

function renderizarSalvas() {
  listaSalvas.replaceChildren();
  const itens = carregar();
  if (itens.length === 0) {
    listaSalvas.appendChild(el('p', null, 'Nenhuma conferência salva ainda.'));
    return;
  }
  for (const item of itens) {
    const auditoria = auditarHolerite(item);
    const caixa = el('div', 'salva');
    caixa.appendChild(el('strong', null,
      item.rotulo || `Salário ${formatarBRL(item.salarioCentavos)} — virada ${formatarDataBR(item.viradaISO)}`));
    caixa.appendChild(el('p', null, auditoria
      ? `Esperado ${formatarBRL(auditoria.esperadoTotalCentavos)}`
        + (auditoria.pagoTotalCentavos !== null
          ? ` • pago ${formatarBRL(auditoria.pagoTotalCentavos)} • ${CARIMBO[auditoria.veredito]}`
          : ` • ${CARIMBO[auditoria.veredito]}`)
      : 'Valores inválidos.'));
    const acoes = el('div', 'acoes');
    const btnUsar = el('button', 'secundario', 'Usar estes valores');
    btnUsar.addEventListener('click', () => {
      inSalario.value = (item.salarioCentavos / 100).toFixed(2).replace('.', ',');
      inVirada.value = item.viradaISO;
      inDivisorAntes.value = String(item.divisorAntes);
      inDivisorDepois.value = String(item.divisorDepois);
      inAdicional.value = String(item.adicionalPct);
      inHeAntes.value = formatarMinutos(item.minutosAntes);
      inHeDepois.value = formatarMinutos(item.minutosDepois);
      inPagoAntes.value = item.pagoAntesCentavos === null
        ? '' : (item.pagoAntesCentavos / 100).toFixed(2).replace('.', ',');
      inPagoDepois.value = item.pagoDepoisCentavos === null
        ? '' : (item.pagoDepoisCentavos / 100).toFixed(2).replace('.', ',');
      atualizarHolerite();
      atualizarEscala();
      document.getElementById('holerite').scrollIntoView({ behavior: 'smooth' });
    });
    const btnExcluir = el('button', 'perigo', 'Excluir');
    btnExcluir.addEventListener('click', () => {
      const restantes = carregar().filter((i) => i.id !== item.id);
      salvar(restantes);
      renderizarSalvas();
      avisar('Conferência excluída deste aparelho.');
    });
    acoes.append(btnUsar, btnExcluir);
    caixa.appendChild(acoes);
    listaSalvas.appendChild(caixa);
  }
}
btnSalvar.addEventListener('click', () => {
  if (!ultimaEntrada) {
    avisar('Preencha a conferência antes de salvar.');
    return;
  }
  const itens = carregar();
  itens.unshift({ ...ultimaEntrada, rotulo: '' });
  const resultado = salvar(itens);
  if (resultado.ok) {
    renderizarSalvas();
    avisar('Conferência salva neste aparelho.');
  } else {
    avisar(resultado.motivo);
  }
});
btnExportar.addEventListener('click', () => {
  const blob = new Blob([exportarJSON(carregar())], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'jornada-confere-auditorias.json';
  a.click();
  URL.revokeObjectURL(url);
});
btnImportar.addEventListener('click', () => inputArquivo.click());
inputArquivo.addEventListener('change', async () => {
  const arquivo = inputArquivo.files?.[0];
  if (!arquivo) return;
  const texto = await arquivo.text();
  const importadas = importarJSON(texto);
  if (importadas.length === 0) {
    avisar('Arquivo sem conferências válidas.');
    return;
  }
  salvar([...importadas, ...carregar()]);
  renderizarSalvas();
  avisar(`${importadas.length} conferência(s) importada(s).`);
  inputArquivo.value = '';
});

// ---------- Fontes ----------
const secFontes = el('section', 'bloco');
secFontes.id = 'fontes';
secFontes.appendChild(el('h2', null, 'Fontes, limites e o que é editável'));
secFontes.appendChild(el('p', null, `Fonte declarada: ${VIRADA.fonte}`));
secFontes.appendChild(el('p', null, VIRADA.avisoFonte));
const listaLimites = el('ul');
for (const texto of [
  'Simulação educativa: não é parecer jurídico, não promete certeza e não substitui sindicato, advogado ou o RH.',
  'Não considera DSR sobre horas extras, adicional noturno, banco de horas, faltas, atrasos nem verbas específicas da sua convenção coletiva — some manualmente se fizerem parte da sua rubrica.',
  'Adicional de hora extra, jornada anterior, horas por dia e tolerância são parâmetros editáveis, rotulados na tela; só 42h, 2 folgas, divisor 220 → 210 e a data de 16/12/2026 vêm da fonte declarada.',
  'Semana da escala que cruza a virada usa limite ponderado pelos dias de cada regra — estimativa para você perguntar, não regra oficial.',
  'Tudo roda no seu aparelho: nenhum número é enviado para servidor algum.',
]) {
  listaLimites.appendChild(el('li', null, texto));
}
secFontes.appendChild(listaLimites);
app.appendChild(secFontes);

// ---------- PWA / rede ----------
const selo = document.getElementById('selo-rede');
function atualizarSelo() {
  selo.textContent = navigator.onLine ? 'Offline pronto' : 'Você está offline';
}
window.addEventListener('online', atualizarSelo);
window.addEventListener('offline', atualizarSelo);
atualizarSelo();
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {
    // Sem service worker o app continua funcionando online.
  });
}

atualizarHolerite();
atualizarEscala();
renderizarSalvas();
document.getElementById('estado-carregando')?.remove();
