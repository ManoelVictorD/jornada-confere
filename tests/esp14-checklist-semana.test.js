import { describe, expect, it } from 'vitest';
import { conferirSemana } from '../src/lib/jornada.js';

// ESP-14, teste baseado em lista de verificação (ISTQB CTFL v4.0,
// seção 4.4.3), passada de 2026-12-28. Regra central: a conferência
// da semana contra o limite de horas e o mínimo de folgas.
// Cobertura declarada: a lista cobre 8 de 8 itens da regra, sendo
// semana exata, excesso de minutos, folga faltante, os dois desvios
// juntos, limite menor da virada, entrada inválida de minutos,
// folga fora da faixa e limite impossível. Cada item da lista é um
// teste executado; item novo na regra exige item novo nesta lista.
const LISTA = [
  {
    item: 'semana exata no limite de 42 horas com 2 folgas confere',
    verificar: () => {
      expect(conferirSemana({
        minutosTrabalhados: 42 * 60, folgas: 2,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      })).toEqual({ excessoMin: 0, folgasFaltantes: 0, veredito: 'confere' });
    },
  },
  {
    item: 'um minuto acima do limite já é excesso de 1',
    verificar: () => {
      const r = conferirSemana({
        minutosTrabalhados: 42 * 60 + 1, folgas: 2,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      });
      expect(r.excessoMin).toBe(1);
      expect(r.veredito).toBe('acima');
    },
  },
  {
    item: 'folga faltante aparece mesmo com horas dentro do limite',
    verificar: () => {
      const r = conferirSemana({
        minutosTrabalhados: 40 * 60, folgas: 1,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      });
      expect(r).toEqual({ excessoMin: 0, folgasFaltantes: 1, veredito: 'acima' });
    },
  },
  {
    item: 'excesso e folga faltante juntos são contados sem se anular',
    verificar: () => {
      const r = conferirSemana({
        minutosTrabalhados: 44 * 60, folgas: 0,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      });
      expect(r).toEqual({ excessoMin: 120, folgasFaltantes: 2, veredito: 'acima' });
    },
  },
  {
    item: 'antes da virada o limite maior de 44 horas ainda confere',
    verificar: () => {
      const r = conferirSemana({
        minutosTrabalhados: 44 * 60, folgas: 1,
        limiteSemanalMin: 44 * 60, folgasMinimas: 1,
      });
      expect(r.veredito).toBe('confere');
    },
  },
  {
    item: 'minutos negativos ou fracionários são recusados sem lançar',
    verificar: () => {
      expect(conferirSemana({
        minutosTrabalhados: -60, folgas: 2,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      })).toBeNull();
      expect(conferirSemana({
        minutosTrabalhados: 2520.5, folgas: 2,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      })).toBeNull();
    },
  },
  {
    item: 'folga acima de 7 ou fracionária é recusada',
    verificar: () => {
      expect(conferirSemana({
        minutosTrabalhados: 2400, folgas: 8,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      })).toBeNull();
      expect(conferirSemana({
        minutosTrabalhados: 2400, folgas: 1.5,
        limiteSemanalMin: 42 * 60, folgasMinimas: 2,
      })).toBeNull();
    },
  },
  {
    item: 'limite zero ou maior que a semana inteira é recusado',
    verificar: () => {
      expect(conferirSemana({
        minutosTrabalhados: 2400, folgas: 2,
        limiteSemanalMin: 0, folgasMinimas: 2,
      })).toBeNull();
      expect(conferirSemana({
        minutosTrabalhados: 2400, folgas: 2,
        limiteSemanalMin: 8 * 24 * 60, folgasMinimas: 2,
      })).toBeNull();
      expect(conferirSemana()).toBeNull();
    },
  },
];

describe('ESP-14 lista de verificação da semana conferida', () => {
  for (const caso of LISTA) {
    it(caso.item, caso.verificar);
  }
  it('a lista executada tem os 8 itens declarados', () => {
    expect(LISTA).toHaveLength(8);
  });
});
