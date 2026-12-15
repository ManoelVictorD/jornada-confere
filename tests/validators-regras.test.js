import { describe, expect, it } from 'vitest';
import { PARAMETROS_EDITAVEIS, VIRADA, parametroEditavel } from '../src/lib/regras.js';
import {
  parseData, parseDivisor, parseDuracaoMinutos, parsePercentual,
  parseValorCentavos, textoSeguro,
} from '../src/lib/validators.js';

describe('parseValorCentavos', () => {
  it('formatos pt-BR', () => {
    expect(parseValorCentavos('3.000,00')).toBe(300000);
    expect(parseValorCentavos('R$ 1.234,56')).toBe(123456);
    expect(parseValorCentavos('3000')).toBe(300000);
    expect(parseValorCentavos('3.000')).toBe(300000);
    expect(parseValorCentavos(3000)).toBe(300000);
  });
  it('zero só com permitirZero', () => {
    expect(parseValorCentavos('0,00')).toBeNull();
    expect(parseValorCentavos('0,00', { permitirZero: true })).toBe(0);
  });
  it('lixo e absurdo retornam null', () => {
    expect(parseValorCentavos('abc')).toBeNull();
    expect(parseValorCentavos('')).toBeNull();
    expect(parseValorCentavos('-100')).toBeNull();
    expect(parseValorCentavos('999999999999')).toBeNull();
    expect(parseValorCentavos(null)).toBeNull();
    expect(parseValorCentavos({})).toBeNull();
  });
});

describe('parseDuracaoMinutos', () => {
  it('formatos aceitos', () => {
    expect(parseDuracaoMinutos('8h24')).toBe(504);
    expect(parseDuracaoMinutos('8:24')).toBe(504);
    expect(parseDuracaoMinutos('8,5')).toBe(510);
    expect(parseDuracaoMinutos('6h')).toBe(360);
    expect(parseDuracaoMinutos('45min')).toBe(45);
    expect(parseDuracaoMinutos('0h00')).toBe(0);
  });
  it('lixo retorna null', () => {
    expect(parseDuracaoMinutos('oito horas')).toBeNull();
    expect(parseDuracaoMinutos('-2h')).toBeNull();
    expect(parseDuracaoMinutos('8:75')).toBeNull();
    expect(parseDuracaoMinutos('')).toBeNull();
    expect(parseDuracaoMinutos(null)).toBeNull();
  });
});

describe('parsePercentual / parseDivisor / parseData', () => {
  it('percentual', () => {
    expect(parsePercentual('50')).toBe(50);
    expect(parsePercentual('62,5%')).toBe(62.5);
    expect(parsePercentual('abc')).toBeNull();
    expect(parsePercentual('-10')).toBeNull();
  });
  it('divisor', () => {
    expect(parseDivisor('220')).toBe(220);
    expect(parseDivisor('210')).toBe(210);
    expect(parseDivisor('0')).toBeNull();
    expect(parseDivisor('x')).toBeNull();
  });
  it('data', () => {
    expect(parseData('2026-12-16')).toBe('2026-12-16');
    expect(parseData('2026-13-01')).toBeNull();
    expect(parseData(20261216)).toBeNull();
  });
  it('textoSeguro corta e limpa controle', () => {
    expect(textoSeguro('a\u0000b')).toBe('ab');
    expect(textoSeguro('x'.repeat(900)).length).toBe(500);
    expect(textoSeguro(null)).toBe('');
  });
});

describe('honestidade da base (regras.js)', () => {
  it('dados da virada são exatamente os da pauta', () => {
    expect(VIRADA.dataISO).toBe('2026-12-16');
    expect(VIRADA.jornadaSemanalNovaHoras).toBe(42);
    expect(VIRADA.folgasSemanaNova).toBe(2);
    expect(VIRADA.divisorAntes).toBe(220);
    expect(VIRADA.divisorDepois).toBe(210);
  });
  it('fonte é declarada e manda conferir o texto oficial', () => {
    expect(VIRADA.fonte).toContain('EC 141/2026');
    expect(VIRADA.avisoFonte).toContain('simulação educativa');
  });
  it('todo parâmetro fora da pauta é rotulado editável', () => {
    expect(PARAMETROS_EDITAVEIS.length).toBeGreaterThan(0);
    for (const p of PARAMETROS_EDITAVEIS) {
      expect(p.nota.toLowerCase()).toContain('editável');
    }
    expect(parametroEditavel('adicionalHoraExtraPct').valorInicial).toBe(50);
    expect(parametroEditavel('inexistente')).toBeNull();
  });
});
