import { describe, expect, it } from 'vitest';
import { auditarHolerite } from '../src/lib/jornada.js';
import { gerarRelatorioTexto } from '../src/lib/relatorio.js';
import { exportarJSON, importarJSON, normalizarAuditoria } from '../src/lib/store.js';

const valida = {
  salarioCentavos: 300000, divisorAntes: 220, divisorDepois: 210,
  adicionalPct: 50, minutosAntes: 360, minutosDepois: 240,
  pagoAntesCentavos: 12273, pagoDepoisCentavos: 8182, viradaISO: '2026-12-16',
};

describe('store adversarial', () => {
  it('normaliza auditoria válida e descarta campos estranhos', () => {
    const n = normalizarAuditoria({ ...valida, cpf: '123', nome: 'Fulano', empresa: 'X' });
    expect(n.salarioCentavos).toBe(300000);
    expect(n).not.toHaveProperty('cpf');
    expect(n).not.toHaveProperty('nome');
    expect(n).not.toHaveProperty('empresa');
  });
  it('rejeita lixo, XSS em id e valores fora da faixa', () => {
    expect(normalizarAuditoria(null)).toBeNull();
    expect(normalizarAuditoria('x')).toBeNull();
    expect(normalizarAuditoria({ ...valida, salarioCentavos: -1 })).toBeNull();
    expect(normalizarAuditoria({ ...valida, minutosDepois: 10 ** 9 })).toBeNull();
    expect(normalizarAuditoria({ ...valida, pagoAntesCentavos: '12273' })).toBeNull();
    const n = normalizarAuditoria({ ...valida, id: '<script>alert(1)</script>' });
    expect(n.id).not.toContain('<');
  });
  it('virada inválida volta para a data da pauta, nunca inventa outra', () => {
    expect(normalizarAuditoria({ ...valida, viradaISO: 'amanhã' }).viradaISO).toBe('2026-12-16');
  });
  it('exportar/importar faz round-trip só com válidas', () => {
    const texto = exportarJSON([valida, { lixo: true }]);
    const importadas = importarJSON(texto);
    expect(importadas).toHaveLength(1);
    expect(importadas[0].salarioCentavos).toBe(300000);
  });
  it('importarJSON com lixo retorna vazio sem lançar', () => {
    expect(importarJSON('não é json')).toEqual([]);
    expect(importarJSON('x'.repeat(300000))).toEqual([]);
    expect(importarJSON(null)).toEqual([]);
  });
});

describe('relatório contestável', () => {
  const auditoria = auditarHolerite(valida);
  const texto = gerarRelatorioTexto(valida, auditoria);
  it('declara fonte, parâmetros editáveis e limites', () => {
    expect(texto).toContain('EC 141/2026');
    expect(texto).toContain('editáveis');
    expect(texto).toContain('sem certeza jurídica');
    expect(texto).toContain('convenção coletiva');
  });
  it('mostra a conta e o resultado a menor', () => {
    expect(texto).toContain('R$ 208,44');
    expect(texto).toContain('A MENOR');
    expect(texto).toContain('divisor antigo');
  });
  it('traz modelo educado de pedido de memória de cálculo', () => {
    expect(texto).toContain('memória de cálculo');
    expect(texto).toContain('R$ 3,89');
  });
  it('entrada nula gera texto vazio', () => {
    expect(gerarRelatorioTexto(null, null)).toBe('');
  });
});
