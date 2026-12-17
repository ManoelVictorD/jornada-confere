// jornada.js — matemática pura da auditoria de jornada/holerite.
//
// Convenções: dinheiro em centavos inteiros, tempo em minutos
// inteiros. Valor-hora intermediário fica em centavos fracionários e
// só arredonda no total (como o holerite faz com a rubrica fechada).
// Nenhuma função lança exceção com entrada inválida: retorna null ou
// veredito explícito — entrada do usuário é entrada não confiável.

export const LIMITE_SALARIO_CENTAVOS = 100_000_000_00; // R$ 100 milhões
export const LIMITE_MINUTOS_MES = 31 * 24 * 60;

function salarioValido(s) {
  return Number.isInteger(s) && s > 0 && s <= LIMITE_SALARIO_CENTAVOS;
}
function divisorValido(d) {
  return Number.isFinite(d) && d >= 1 && d <= 1000;
}
function adicionalValido(p) {
  return Number.isFinite(p) && p >= 0 && p <= 1000;
}
function minutosValidos(m) {
  return Number.isInteger(m) && m >= 0 && m <= LIMITE_MINUTOS_MES;
}

/** Valor-hora em centavos (fracionário) = salário mensal / divisor. */
export function valorHoraCentavos(salarioCentavos, divisor) {
  if (!salarioValido(salarioCentavos) || !divisorValido(divisor)) return null;
  return salarioCentavos / divisor;
}

/** Valor da hora extra em centavos (fracionário), com o adicional %. */
export function valorHoraExtraCentavos(salarioCentavos, divisor, adicionalPct) {
  const hora = valorHoraCentavos(salarioCentavos, divisor);
  if (hora === null || !adicionalValido(adicionalPct)) return null;
  return hora * (1 + adicionalPct / 100);
}

/** Total de horas extras do período, em centavos inteiros. */
export function totalHoraExtraCentavos(salarioCentavos, divisor, adicionalPct, minutos) {
  const valor = valorHoraExtraCentavos(salarioCentavos, divisor, adicionalPct);
  if (valor === null || !minutosValidos(minutos)) return null;
  return Math.round((valor * minutos) / 60);
}

/**
 * Auditoria do holerite separando antes/depois da virada.
 * pagoAntes/pagoDepois em centavos ou null (usuário não informou).
 * Veredito compara pago × esperado com a tolerância de arredondamento.
 * @param {any} [entrada] valores validados em tempo de execução
 */
export function auditarHolerite({
  salarioCentavos,
  divisorAntes,
  divisorDepois,
  adicionalPct,
  minutosAntes,
  minutosDepois,
  pagoAntesCentavos = null,
  pagoDepoisCentavos = null,
  toleranciaCentavos = 2,
} = {}) {
  const esperadoAntes = totalHoraExtraCentavos(salarioCentavos, divisorAntes, adicionalPct, minutosAntes);
  const esperadoDepois = totalHoraExtraCentavos(salarioCentavos, divisorDepois, adicionalPct, minutosDepois);
  if (esperadoAntes === null || esperadoDepois === null) return null;
  const pagoOk = (v) => v === null || (Number.isInteger(v) && v >= 0 && v <= LIMITE_SALARIO_CENTAVOS);
  if (!pagoOk(pagoAntesCentavos) || !pagoOk(pagoDepoisCentavos)) return null;
  const tolerancia = Number.isInteger(toleranciaCentavos) && toleranciaCentavos >= 0
    ? toleranciaCentavos : 2;

  const esperadoTotal = esperadoAntes + esperadoDepois;
  const temPago = pagoAntesCentavos !== null || pagoDepoisCentavos !== null;
  const pagoTotal = temPago ? (pagoAntesCentavos ?? 0) + (pagoDepoisCentavos ?? 0) : null;
  const diferenca = temPago ? pagoTotal - esperadoTotal : null;

  let veredito = 'sem-pago';
  if (diferenca !== null) {
    if (Math.abs(diferenca) <= tolerancia) veredito = 'confere';
    else if (diferenca < 0) veredito = 'a-menor';
    else veredito = 'a-maior';
  }

  const horaAntes = valorHoraCentavos(salarioCentavos, divisorAntes);
  const horaDepois = valorHoraCentavos(salarioCentavos, divisorDepois);
  // Quanto a mesma hora extra valeria se o divisor antigo continuasse
  // valendo depois da virada — é a conta que expõe o erro clássico de
  // dezembro: pagar o período novo com o divisor velho.
  const esperadoDepoisDivisorVelho = totalHoraExtraCentavos(
    salarioCentavos, divisorAntes, adicionalPct, minutosDepois,
  );

  return {
    valorHoraAntesCentavos: horaAntes,
    valorHoraDepoisCentavos: horaDepois,
    valorHoraExtraAntesCentavos: valorHoraExtraCentavos(salarioCentavos, divisorAntes, adicionalPct),
    valorHoraExtraDepoisCentavos: valorHoraExtraCentavos(salarioCentavos, divisorDepois, adicionalPct),
    esperadoAntesCentavos: esperadoAntes,
    esperadoDepoisCentavos: esperadoDepois,
    esperadoTotalCentavos: esperadoTotal,
    esperadoDepoisDivisorVelhoCentavos: esperadoDepoisDivisorVelho,
    pagoAntesCentavos,
    pagoDepoisCentavos,
    pagoTotalCentavos: pagoTotal,
    diferencaCentavos: diferenca,
    toleranciaCentavos: tolerancia,
    veredito,
    ganhoValorHoraCentavos: horaDepois - horaAntes,
    variacaoValorHoraPct: (horaDepois / horaAntes - 1) * 100,
  };
}

/** Parse estrito de data ISO (AAAA-MM-DD) com data real no calendário. */
export function parseDataISO(texto) {
  if (typeof texto !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(texto.trim());
  if (!m) return null;
  const ano = Number(m[1]);
  const mes = Number(m[2]);
  const dia = Number(m[3]);
  if (ano < 1900 || ano > 2200 || mes < 1 || mes > 12 || dia < 1 || dia > 31) return null;
  const d = new Date(Date.UTC(ano, mes - 1, dia));
  if (d.getUTCFullYear() !== ano || d.getUTCMonth() !== mes - 1 || d.getUTCDate() !== dia) return null;
  return { ano, mes, dia };
}

export function formatarDataISO({ ano, mes, dia }) {
  const p = (n) => String(n).padStart(2, '0');
  return `${ano}-${p(mes)}-${p(dia)}`;
}

export function formatarDataBR(iso) {
  const d = parseDataISO(iso);
  if (!d) return '';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.dia)}/${p(d.mes)}/${d.ano}`;
}

/**
 * Quantos dias do mês caem antes e a partir da virada.
 * Virada fora do mês: tudo antes ou tudo depois (sem inventar corte).
 */
export function diasAntesDepois(ano, mes, viradaISO) {
  if (!Number.isInteger(ano) || !Number.isInteger(mes) || mes < 1 || mes > 12) return null;
  const virada = parseDataISO(viradaISO);
  if (!virada) return null;
  const diasMes = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
  let diasAntes = 0;
  for (let dia = 1; dia <= diasMes; dia += 1) {
    const iso = formatarDataISO({ ano, mes, dia });
    if (iso < viradaISO) diasAntes += 1;
  }
  return { diasMes, diasAntes, diasDepois: diasMes - diasAntes };
}

/** Jornada diária média em minutos: 42h em 5 dias = 504 (8h24). */
export function jornadaDiariaMediaMin(jornadaSemanalHoras, diasTrabalhados) {
  if (!Number.isFinite(jornadaSemanalHoras) || jornadaSemanalHoras <= 0 || jornadaSemanalHoras > 168) return null;
  if (!Number.isInteger(diasTrabalhados) || diasTrabalhados < 1 || diasTrabalhados > 7) return null;
  return Math.round((jornadaSemanalHoras * 60) / diasTrabalhados);
}

/** Conferência de uma semana: excesso de horas e folgas faltantes.
 * @param {any} [entrada] valores validados em tempo de execução */
export function conferirSemana({ minutosTrabalhados, folgas, limiteSemanalMin, folgasMinimas } = {}) {
  if (!minutosValidos(minutosTrabalhados)) return null;
  if (!Number.isInteger(folgas) || folgas < 0 || folgas > 7) return null;
  if (!Number.isInteger(limiteSemanalMin) || limiteSemanalMin <= 0 || limiteSemanalMin > 7 * 24 * 60) return null;
  if (!Number.isInteger(folgasMinimas) || folgasMinimas < 0 || folgasMinimas > 7) return null;
  const excessoMin = Math.max(0, minutosTrabalhados - limiteSemanalMin);
  const folgasFaltantes = Math.max(0, folgasMinimas - folgas);
  return {
    excessoMin,
    folgasFaltantes,
    veredito: excessoMin === 0 && folgasFaltantes === 0 ? 'confere' : 'acima',
  };
}

/**
 * Análise da escala do mês: semanas de segunda a domingo, com os dias
 * de folga marcados pelo usuário. Semana que cruza a virada tem o
 * limite ponderado pelos dias de cada regra — estimativa rotulada,
 * nunca regra oficial (a interface mostra o rótulo "semana mista").
 * @param {any} [entrada] valores validados em tempo de execução
 */
export function analisarEscalaMes({
  ano,
  mes,
  viradaISO,
  folgasISO = [],
  minutosPorDia,
  limiteAntesMin,
  limiteDepoisMin,
  folgasMinimas,
} = {}) {
  const corte = diasAntesDepois(ano, mes, viradaISO);
  if (!corte) return null;
  if (!Number.isInteger(minutosPorDia) || minutosPorDia <= 0 || minutosPorDia > 24 * 60) return null;
  if (!Number.isInteger(limiteAntesMin) || limiteAntesMin <= 0) return null;
  if (!Number.isInteger(limiteDepoisMin) || limiteDepoisMin <= 0) return null;
  if (!Number.isInteger(folgasMinimas) || folgasMinimas < 0 || folgasMinimas > 7) return null;
  const folgas = new Set((Array.isArray(folgasISO) ? folgasISO : []).filter((d) => parseDataISO(d)));

  const semanas = [];
  let semana = null;
  const fechar = () => { if (semana) semanas.push(semana); semana = null; };
  for (let dia = 1; dia <= corte.diasMes; dia += 1) {
    const data = new Date(Date.UTC(ano, mes - 1, dia));
    const diaSemana = (data.getUTCDay() + 6) % 7; // 0 = segunda
    const iso = formatarDataISO({ ano, mes, dia });
    if (diaSemana === 0 || semana === null) {
      fechar();
      semana = {
        inicioISO: iso, fimISO: iso, diasNoMes: 0, diasAntes: 0, diasDepois: 0,
        folgas: 0, diasTrabalhados: 0, minutos: 0,
      };
    }
    semana.fimISO = iso;
    semana.diasNoMes += 1;
    if (iso < viradaISO) semana.diasAntes += 1; else semana.diasDepois += 1;
    if (folgas.has(iso)) semana.folgas += 1;
    else { semana.diasTrabalhados += 1; semana.minutos += minutosPorDia; }
    if (diaSemana === 6) fechar();
  }
  fechar();

  for (const s of semanas) {
    s.mista = s.diasAntes > 0 && s.diasDepois > 0;
    // Limite ponderado pelos dias de cada regra dentro da semana.
    s.limiteMin = Math.round(
      (s.diasAntes * limiteAntesMin + s.diasDepois * limiteDepoisMin) / Math.max(1, s.diasNoMes),
    );
    // Folga mínima só é cobrada em semana inteira dentro do mês;
    // semana cortada pelo mês é parcial e não gera acusação.
    s.parcial = s.diasNoMes < 7;
    const conf = conferirSemana({
      minutosTrabalhados: s.minutos,
      folgas: s.folgas,
      limiteSemanalMin: s.limiteMin,
      folgasMinimas: s.parcial ? 0 : folgasMinimas,
    });
    s.excessoMin = conf.excessoMin;
    s.folgasFaltantes = conf.folgasFaltantes;
    s.veredito = conf.veredito;
  }

  return {
    ...corte,
    semanas,
    totalMinutos: semanas.reduce((t, s) => t + s.minutos, 0),
    totalFolgas: semanas.reduce((t, s) => t + s.folgas, 0),
    semanasAcima: semanas.filter((s) => s.veredito === 'acima').length,
  };
}

/** 504 → "8h24"; 60 → "1h00"; 45 → "0h45". */
export function formatarMinutos(minutos) {
  if (!Number.isFinite(minutos)) return '';
  const sinal = minutos < 0 ? '-' : '';
  const abs = Math.round(Math.abs(minutos));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `${sinal}${h}h${String(m).padStart(2, '0')}`;
}

/** Centavos inteiros → "R$ 1.234,56" (sem depender de Intl/ICU). */
export function formatarBRL(centavos) {
  if (!Number.isFinite(centavos)) return '';
  const sinal = centavos < 0 ? '-' : '';
  const abs = Math.round(Math.abs(centavos));
  const reais = Math.floor(abs / 100);
  const cents = abs % 100;
  const agrupado = String(reais).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${sinal}R$ ${agrupado},${String(cents).padStart(2, '0')}`;
}
