// validators.js — entrada não confiável. Nada lança exceção com lixo.
import { LIMITE_MINUTOS_MES, LIMITE_SALARIO_CENTAVOS, parseDataISO } from './jornada.js';

/** "3.000,00" / "R$ 3000" / 3000 → centavos inteiros ou null. */
export function parseValorCentavos(entrada, { permitirZero = false } = {}) {
  const minimoOk = (v) => (permitirZero ? v >= 0 : v > 0);
  if (typeof entrada === 'number') {
    if (!Number.isFinite(entrada) || !minimoOk(entrada)) return null;
    const centavos = Math.round(entrada * 100);
    return centavos <= LIMITE_SALARIO_CENTAVOS ? centavos : null;
  }
  if (typeof entrada !== 'string') return null;
  let s = entrada.trim().replace(/^R\$\s*/i, '').replace(/\s/g, '');
  if (!s || /[^\d.,]/.test(s)) return null;
  if (s.includes(',')) {
    s = s.replace(/\./g, '').replace(',', '.');
    if ((s.match(/\./g) ?? []).length > 1) return null;
  } else if ((s.match(/\./g) ?? []).length > 1) {
    s = s.replace(/\./g, '');
  } else if (/^\d+\.\d{3}$/.test(s)) {
    s = s.replace('.', '');
  }
  const valor = Number(s);
  if (!Number.isFinite(valor) || !minimoOk(valor)) return null;
  const centavos = Math.round(valor * 100);
  return centavos <= LIMITE_SALARIO_CENTAVOS ? centavos : null;
}

/** Percentual do adicional: 0–1000, aceita "50", "50%", "62,5". */
export function parsePercentual(entrada) {
  if (typeof entrada === 'number') {
    return Number.isFinite(entrada) && entrada >= 0 && entrada <= 1000 ? entrada : null;
  }
  if (typeof entrada !== 'string') return null;
  const s = entrada.trim().replace(/%$/, '').replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(s)) return null;
  const valor = Number(s);
  return valor >= 0 && valor <= 1000 ? valor : null;
}

/** Divisor do salário: inteiro ou decimal entre 1 e 1000. */
export function parseDivisor(entrada) {
  const n = typeof entrada === 'string'
    ? Number(entrada.trim().replace(',', '.'))
    : entrada;
  return Number.isFinite(n) && n >= 1 && n <= 1000 ? n : null;
}

/**
 * Duração → minutos inteiros. Aceita "8h24", "8:24", "8,5" (horas
 * decimais), "8h", "45min". Rejeita lixo, negativo e acima do mês.
 */
export function parseDuracaoMinutos(entrada) {
  if (typeof entrada === 'number') {
    return Number.isInteger(entrada) && entrada >= 0 && entrada <= LIMITE_MINUTOS_MES
      ? entrada : null;
  }
  if (typeof entrada !== 'string') return null;
  const s = entrada.trim().toLowerCase().replace(/\s/g, '');
  if (!s) return null;
  let minutos = null;
  let m = /^(\d{1,3})h([0-5]?\d)?(?:min)?$/.exec(s);
  if (m) minutos = Number(m[1]) * 60 + Number(m[2] ?? 0);
  if (minutos === null) {
    m = /^(\d{1,3}):([0-5]\d)$/.exec(s);
    if (m) minutos = Number(m[1]) * 60 + Number(m[2]);
  }
  if (minutos === null) {
    m = /^(\d{1,4})min$/.exec(s);
    if (m) minutos = Number(m[1]);
  }
  if (minutos === null && /^\d+([.,]\d+)?$/.test(s)) {
    minutos = Math.round(Number(s.replace(',', '.')) * 60);
  }
  if (minutos === null || minutos < 0 || minutos > LIMITE_MINUTOS_MES) return null;
  return minutos;
}

/** Data ISO válida ou null (reaproveita o parse estrito do domínio). */
export function parseData(entrada) {
  return parseDataISO(typeof entrada === 'string' ? entrada : '') ? entrada.trim() : null;
}

export function textoSeguro(entrada, teto = 500) {
  if (typeof entrada !== 'string') return '';
  return entrada.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').slice(0, teto);
}
