// store.js — auditorias salvas no aparelho (localStorage).
// Nunca salva nome, CPF, matrícula nem empresa: só os números da conta.
import { LIMITE_MINUTOS_MES, LIMITE_SALARIO_CENTAVOS, parseDataISO } from './jornada.js';
import { textoSeguro } from './validators.js';

const CHAVE = 'jornada-confere:v1';
const MAX_ITENS = 50;

function storage() {
  try { return globalThis.localStorage ?? null; } catch { return null; }
}

const inteiroNaFaixa = (v, min, max) => (Number.isInteger(v) && v >= min && v <= max ? v : null);
const numeroNaFaixa = (v, min, max) => (Number.isFinite(v) && v >= min && v <= max ? v : null);

export function normalizarAuditoria(bruta) {
  if (!bruta || typeof bruta !== 'object' || Array.isArray(bruta)) return null;
  const salarioCentavos = inteiroNaFaixa(bruta.salarioCentavos, 1, LIMITE_SALARIO_CENTAVOS);
  const divisorAntes = numeroNaFaixa(bruta.divisorAntes, 1, 1000);
  const divisorDepois = numeroNaFaixa(bruta.divisorDepois, 1, 1000);
  const adicionalPct = numeroNaFaixa(bruta.adicionalPct, 0, 1000);
  const minutosAntes = inteiroNaFaixa(bruta.minutosAntes, 0, LIMITE_MINUTOS_MES);
  const minutosDepois = inteiroNaFaixa(bruta.minutosDepois, 0, LIMITE_MINUTOS_MES);
  if ([salarioCentavos, divisorAntes, divisorDepois, adicionalPct, minutosAntes, minutosDepois]
    .some((v) => v === null)) return null;
  const pagoAntesCentavos = bruta.pagoAntesCentavos === null || bruta.pagoAntesCentavos === undefined
    ? null : inteiroNaFaixa(bruta.pagoAntesCentavos, 0, LIMITE_SALARIO_CENTAVOS);
  const pagoDepoisCentavos = bruta.pagoDepoisCentavos === null || bruta.pagoDepoisCentavos === undefined
    ? null : inteiroNaFaixa(bruta.pagoDepoisCentavos, 0, LIMITE_SALARIO_CENTAVOS);
  if (bruta.pagoAntesCentavos != null && pagoAntesCentavos === null) return null;
  if (bruta.pagoDepoisCentavos != null && pagoDepoisCentavos === null) return null;
  const viradaISO = typeof bruta.viradaISO === 'string' && parseDataISO(bruta.viradaISO)
    ? bruta.viradaISO : '2026-12-16';
  const id = typeof bruta.id === 'string' && /^[\w-]{1,64}$/.test(bruta.id)
    ? bruta.id : `aud-${Date.now().toString(36)}`;
  const criadaEm = typeof bruta.criadaEm === 'string' && !Number.isNaN(Date.parse(bruta.criadaEm))
    ? bruta.criadaEm : new Date().toISOString();
  return {
    id,
    rotulo: textoSeguro(bruta.rotulo, 80),
    salarioCentavos,
    divisorAntes,
    divisorDepois,
    adicionalPct,
    minutosAntes,
    minutosDepois,
    pagoAntesCentavos,
    pagoDepoisCentavos,
    viradaISO,
    criadaEm,
  };
}

export function carregar() {
  const s = storage();
  if (!s) return [];
  try {
    const bruto = JSON.parse(s.getItem(CHAVE) ?? '[]');
    if (!Array.isArray(bruto)) return [];
    return bruto.map(normalizarAuditoria).filter(Boolean).slice(0, MAX_ITENS);
  } catch { return []; }
}

export function salvar(itens) {
  const s = storage();
  if (!s) return { ok: false, motivo: 'Armazenamento local indisponível neste navegador.' };
  try {
    const limpos = (Array.isArray(itens) ? itens : [])
      .map(normalizarAuditoria).filter(Boolean).slice(0, MAX_ITENS);
    s.setItem(CHAVE, JSON.stringify(limpos));
    return { ok: true, itens: limpos };
  } catch {
    return { ok: false, motivo: 'Não foi possível salvar no aparelho (armazenamento cheio ou bloqueado).' };
  }
}

export function exportarJSON(itens) {
  const limpos = (Array.isArray(itens) ? itens : []).map(normalizarAuditoria).filter(Boolean);
  return JSON.stringify({ app: 'jornada-confere', versao: 1, auditorias: limpos }, null, 2);
}

export function importarJSON(texto) {
  if (typeof texto !== 'string' || texto.length > 200_000) return [];
  try {
    const bruto = JSON.parse(texto);
    const lista = Array.isArray(bruto) ? bruto : bruto?.auditorias;
    if (!Array.isArray(lista)) return [];
    return lista.map(normalizarAuditoria).filter(Boolean).slice(0, MAX_ITENS);
  } catch { return []; }
}
