import { describe, expect, it } from 'vitest';
import {
  analisarEscalaMes, auditarHolerite, conferirSemana, diasAntesDepois,
  formatarBRL, formatarDataBR, formatarMinutos, jornadaDiariaMediaMin,
  parseDataISO, totalHoraExtraCentavos, valorHoraCentavos, valorHoraExtraCentavos,
} from '../src/lib/jornada.js';

describe('valor-hora e divisor', () => {
  it('salário 3000 ÷ 220 = 13,6363...', () => {
    expect(valorHoraCentavos(300000, 220)).toBeCloseTo(1363.6363, 3);
  });
  it('salário 3000 ÷ 210 = 14,2857... (valor-hora sobe na virada)', () => {
    expect(valorHoraCentavos(300000, 210)).toBeCloseTo(1428.5714, 3);
    expect(valorHoraCentavos(300000, 210)).toBeGreaterThan(valorHoraCentavos(300000, 220));
  });
  it('rejeita salário e divisor inválidos sem lançar', () => {
    expect(valorHoraCentavos(0, 220)).toBeNull();
    expect(valorHoraCentavos(-1, 220)).toBeNull();
    expect(valorHoraCentavos(300000, 0)).toBeNull();
    expect(valorHoraCentavos('3000', 220)).toBeNull();
    expect(valorHoraCentavos(Number.NaN, 220)).toBeNull();
  });
  it('hora extra com 50% antes e depois', () => {
    expect(valorHoraExtraCentavos(300000, 220, 50)).toBeCloseTo(2045.4545, 3);
    expect(valorHoraExtraCentavos(300000, 210, 50)).toBeCloseTo(2142.8571, 3);
  });
  it('adicional 0% = valor-hora puro; 100% = dobro', () => {
    expect(valorHoraExtraCentavos(300000, 210, 0)).toBeCloseTo(valorHoraCentavos(300000, 210));
    expect(valorHoraExtraCentavos(300000, 210, 100)).toBeCloseTo(2 * valorHoraCentavos(300000, 210));
  });
  it('total de HE arredonda só no fechamento', () => {
    expect(totalHoraExtraCentavos(300000, 220, 50, 360)).toBe(12273); // 6h
    expect(totalHoraExtraCentavos(300000, 210, 50, 240)).toBe(8571); // 4h
    expect(totalHoraExtraCentavos(300000, 220, 50, 240)).toBe(8182); // 4h divisor velho
  });
  it('zero minutos = zero centavos', () => {
    expect(totalHoraExtraCentavos(300000, 210, 50, 0)).toBe(0);
  });
});

describe('auditarHolerite', () => {
  const base = {
    salarioCentavos: 300000, divisorAntes: 220, divisorDepois: 210,
    adicionalPct: 50, minutosAntes: 360, minutosDepois: 240,
  };
  it('exemplo da tela: pago depois com divisor velho = a menor em R$ 3,89', () => {
    const a = auditarHolerite({ ...base, pagoAntesCentavos: 12273, pagoDepoisCentavos: 8182 });
    expect(a.esperadoTotalCentavos).toBe(20844);
    expect(a.pagoTotalCentavos).toBe(20455);
    expect(a.diferencaCentavos).toBe(-389);
    expect(a.veredito).toBe('a-menor');
    expect(a.esperadoDepoisDivisorVelhoCentavos).toBe(8182);
  });
  it('pago exato = confere', () => {
    const a = auditarHolerite({ ...base, pagoAntesCentavos: 12273, pagoDepoisCentavos: 8571 });
    expect(a.veredito).toBe('confere');
    expect(a.diferencaCentavos).toBe(0);
  });
  it('diferença dentro da tolerância = confere', () => {
    const a = auditarHolerite({ ...base, pagoAntesCentavos: 12272, pagoDepoisCentavos: 8571 });
    expect(a.veredito).toBe('confere');
  });
  it('pago acima = a maior', () => {
    const a = auditarHolerite({ ...base, pagoAntesCentavos: 13000, pagoDepoisCentavos: 8571 });
    expect(a.veredito).toBe('a-maior');
  });
  it('sem pago informado = sem-pago, só esperado', () => {
    const a = auditarHolerite(base);
    expect(a.veredito).toBe('sem-pago');
    expect(a.pagoTotalCentavos).toBeNull();
    expect(a.esperadoTotalCentavos).toBe(20844);
  });
  it('variação do valor-hora 220→210 é +4,76%', () => {
    const a = auditarHolerite(base);
    expect(a.variacaoValorHoraPct).toBeCloseTo(4.7619, 3);
  });
  it('entrada inválida retorna null sem lançar', () => {
    expect(auditarHolerite()).toBeNull();
    expect(auditarHolerite({ ...base, salarioCentavos: -5 })).toBeNull();
    expect(auditarHolerite({ ...base, minutosDepois: 999999 })).toBeNull();
    expect(auditarHolerite({ ...base, pagoAntesCentavos: -1 })).toBeNull();
  });
});

describe('datas e virada', () => {
  it('dezembro/2026: 15 dias antes, 16 a partir de 16/12', () => {
    expect(diasAntesDepois(2026, 12, '2026-12-16'))
      .toEqual({ diasMes: 31, diasAntes: 15, diasDepois: 16 });
  });
  it('virada no dia 1: tudo depois; virada fora do mês: tudo antes', () => {
    expect(diasAntesDepois(2026, 12, '2026-12-01').diasAntes).toBe(0);
    expect(diasAntesDepois(2026, 12, '2027-01-01').diasDepois).toBe(0);
  });
  it('parseDataISO rejeita data inexistente e lixo', () => {
    expect(parseDataISO('2026-02-30')).toBeNull();
    expect(parseDataISO('16/12/2026')).toBeNull();
    expect(parseDataISO('2026-12-16')).toEqual({ ano: 2026, mes: 12, dia: 16 });
    expect(parseDataISO(null)).toBeNull();
  });
  it('formatarDataBR', () => {
    expect(formatarDataBR('2026-12-16')).toBe('16/12/2026');
    expect(formatarDataBR('lixo')).toBe('');
  });
});

describe('escala', () => {
  it('42h em 5 dias = 8h24 por dia', () => {
    expect(jornadaDiariaMediaMin(42, 5)).toBe(504);
    expect(formatarMinutos(504)).toBe('8h24');
  });
  it('semana dentro do limite com 2 folgas confere', () => {
    const c = conferirSemana({
      minutosTrabalhados: 42 * 60, folgas: 2, limiteSemanalMin: 42 * 60, folgasMinimas: 2,
    });
    expect(c).toEqual({ excessoMin: 0, folgasFaltantes: 0, veredito: 'confere' });
  });
  it('semana de 44h na regra de 42h acusa 2h de excesso', () => {
    const c = conferirSemana({
      minutosTrabalhados: 44 * 60, folgas: 2, limiteSemanalMin: 42 * 60, folgasMinimas: 2,
    });
    expect(c.excessoMin).toBe(120);
    expect(c.veredito).toBe('acima');
  });
  it('folga faltando é acusada mesmo sem excesso de horas', () => {
    const c = conferirSemana({
      minutosTrabalhados: 40 * 60, folgas: 1, limiteSemanalMin: 42 * 60, folgasMinimas: 2,
    });
    expect(c.folgasFaltantes).toBe(1);
    expect(c.veredito).toBe('acima');
  });
  it('escala sáb/dom de folga a 8h24: semanas inteiras depois da virada conferem', () => {
    const folgasISO = [];
    for (let dia = 1; dia <= 31; dia += 1) {
      const dow = new Date(Date.UTC(2026, 11, dia)).getUTCDay();
      if (dow === 0 || dow === 6) folgasISO.push(`2026-12-${String(dia).padStart(2, '0')}`);
    }
    const analise = analisarEscalaMes({
      ano: 2026, mes: 12, viradaISO: '2026-12-16', folgasISO,
      minutosPorDia: 504, limiteAntesMin: 44 * 60, limiteDepoisMin: 42 * 60, folgasMinimas: 2,
    });
    expect(analise.diasAntes).toBe(15);
    expect(analise.diasDepois).toBe(16);
    const semanaDepois = analise.semanas.find((s) => s.inicioISO === '2026-12-21');
    expect(semanaDepois.minutos).toBe(5 * 504);
    expect(semanaDepois.veredito).toBe('confere');
    const mista = analise.semanas.find((s) => s.mista);
    expect(mista).toBeTruthy();
    expect(mista.inicioISO).toBe('2026-12-14');
  });
  it('sem nenhuma folga, semanas inteiras acusam folga faltante', () => {
    const analise = analisarEscalaMes({
      ano: 2026, mes: 12, viradaISO: '2026-12-16', folgasISO: [],
      minutosPorDia: 504, limiteAntesMin: 44 * 60, limiteDepoisMin: 42 * 60, folgasMinimas: 2,
    });
    expect(analise.semanasAcima).toBeGreaterThan(0);
    expect(analise.totalFolgas).toBe(0);
  });
  it('entrada inválida retorna null', () => {
    expect(analisarEscalaMes({ ano: 2026, mes: 13, viradaISO: '2026-12-16', minutosPorDia: 504, limiteAntesMin: 2640, limiteDepoisMin: 2520, folgasMinimas: 2 })).toBeNull();
    expect(conferirSemana({ minutosTrabalhados: -1, folgas: 2, limiteSemanalMin: 2520, folgasMinimas: 2 })).toBeNull();
  });
});

describe('formatação', () => {
  it('formatarBRL agrupa milhar e trata negativo', () => {
    expect(formatarBRL(20844)).toBe('R$ 208,44');
    expect(formatarBRL(123456789)).toBe('R$ 1.234.567,89');
    expect(formatarBRL(-389)).toBe('-R$ 3,89');
    expect(formatarBRL(0)).toBe('R$ 0,00');
  });
  it('formatarMinutos', () => {
    expect(formatarMinutos(60)).toBe('1h00');
    expect(formatarMinutos(45)).toBe('0h45');
    expect(formatarMinutos(-90)).toBe('-1h30');
  });
});
