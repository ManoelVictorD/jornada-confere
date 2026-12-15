// fuzz.mjs — fuzzing das funções puras (baseline A46).
// 2000 iterações com seed fixo: entradas aleatórias e hostis contra
// validadores, auditoria, escala, relatório e importação.
import {
  analisarEscalaMes, auditarHolerite, conferirSemana, diasAntesDepois,
  totalHoraExtraCentavos,
} from '../src/lib/jornada.js';
import { gerarRelatorioTexto } from '../src/lib/relatorio.js';
import { importarJSON, normalizarAuditoria } from '../src/lib/store.js';
import {
  parseData, parseDivisor, parseDuracaoMinutos, parsePercentual,
  parseValorCentavos, textoSeguro,
} from '../src/lib/validators.js';

const ITERACOES = 2000;
let seed = 20261215;
function rand() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}
const ALFABETO = 'abcXYZ019 .-/()@<>"\'\u0000⏰áéç,%R$hmin:';
function lixo(max = 80) {
  const n = Math.floor(rand() * max);
  let s = '';
  for (let i = 0; i < n; i += 1) s += ALFABETO[Math.floor(rand() * ALFABETO.length)];
  return s;
}
function valorAleatorio() {
  const r = rand();
  if (r < 0.55) return lixo();
  if (r < 0.65) return Math.floor(rand() * 1e9) - 5e8;
  if (r < 0.75) return null;
  if (r < 0.85) return { salarioCentavos: rand() * 1e7, divisorAntes: lixo(4) };
  return [lixo(10), lixo(10)];
}

let falhas = 0;
function check(nome, fn) {
  try { fn(); } catch (erro) {
    falhas += 1;
    console.error(`FUZZ FALHOU em ${nome}: ${erro.message}`);
  }
}

for (let i = 0; i < ITERACOES; i += 1) {
  const a = valorAleatorio();
  const b = valorAleatorio();
  check('validadores', () => {
    const valor = parseValorCentavos(a);
    if (valor !== null && !(valor > 0 && valor <= 100_000_000_00)) throw new Error('valor fora do teto');
    const pct = parsePercentual(b);
    if (pct !== null && !(pct >= 0 && pct <= 1000)) throw new Error('percentual fora da faixa');
    const div = parseDivisor(a);
    if (div !== null && !(div >= 1 && div <= 1000)) throw new Error('divisor fora da faixa');
    const dur = parseDuracaoMinutos(b);
    if (dur !== null && !(dur >= 0 && dur <= 31 * 24 * 60)) throw new Error('duração fora da faixa');
    if (textoSeguro(a).length > 500) throw new Error('textoSeguro estourou o teto');
    parseData(a);
  });
  check('auditoria', () => {
    const entrada = {
      salarioCentavos: Math.floor(rand() * 2e6) + 1,
      divisorAntes: 150 + Math.floor(rand() * 150),
      divisorDepois: 150 + Math.floor(rand() * 150),
      adicionalPct: Math.floor(rand() * 200),
      minutosAntes: Math.floor(rand() * 2000),
      minutosDepois: Math.floor(rand() * 2000),
      pagoAntesCentavos: rand() > 0.5 ? Math.floor(rand() * 50000) : null,
      pagoDepoisCentavos: rand() > 0.5 ? Math.floor(rand() * 50000) : null,
      viradaISO: '2026-12-16',
    };
    const aud = auditarHolerite(entrada);
    if (!aud) throw new Error('auditoria válida retornou null');
    if (aud.esperadoTotalCentavos !== aud.esperadoAntesCentavos + aud.esperadoDepoisCentavos) {
      throw new Error('total esperado não é a soma dos períodos');
    }
    if (entrada.divisorDepois < entrada.divisorAntes
      && aud.valorHoraDepoisCentavos <= aud.valorHoraAntesCentavos) {
      throw new Error('divisor menor deveria subir o valor-hora');
    }
    if (aud.pagoTotalCentavos !== null
      && aud.diferencaCentavos !== aud.pagoTotalCentavos - aud.esperadoTotalCentavos) {
      throw new Error('diferença inconsistente');
    }
    const rel = gerarRelatorioTexto(entrada, aud);
    if (!rel.includes('sem certeza jurídica')) throw new Error('relatório sem ressalva jurídica');
    totalHoraExtraCentavos(rand() * 1e8, rand() * 500, rand() * 300, Math.floor(rand() * 5000));
  });
  check('escala', () => {
    const corte = diasAntesDepois(2026, 12, '2026-12-16');
    if (corte.diasAntes + corte.diasDepois !== corte.diasMes) throw new Error('corte não fecha o mês');
    const analise = analisarEscalaMes({
      ano: 2026, mes: 12, viradaISO: '2026-12-16',
      folgasISO: [lixo(10), '2026-12-25', '2026-12-26'],
      minutosPorDia: 300 + Math.floor(rand() * 400),
      limiteAntesMin: 44 * 60, limiteDepoisMin: 42 * 60, folgasMinimas: 2,
    });
    if (!analise) throw new Error('escala válida retornou null');
    const somaSemanas = analise.semanas.reduce((t, s) => t + s.diasNoMes, 0);
    if (somaSemanas !== 31) throw new Error('semanas não cobrem o mês');
    conferirSemana({
      minutosTrabalhados: Math.floor(rand() * 5000),
      folgas: Math.floor(rand() * 8),
      limiteSemanalMin: 42 * 60, folgasMinimas: 2,
    });
  });
  check('importação', () => {
    importarJSON(lixo(300));
    normalizarAuditoria(a);
  });
}

if (falhas > 0) {
  console.error(`FUZZ: ${falhas} falha(s) em ${ITERACOES} iterações.`);
  process.exit(1);
}
console.log(`FUZZ OK: ${ITERACOES} iterações sem crash nem invariante quebrada.`);
