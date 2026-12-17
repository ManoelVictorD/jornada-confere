// Testes antecipatórios (A109): metamórfico + golden + combinatorial.
import { describe, expect, it } from "vitest";
import { valorHoraCentavos, totalHoraExtraCentavos, formatarBRL } from "../src/lib/jornada.js";

describe("antecipatórios", () => {
  it("metamórfico: dobrar salário dobra valor-hora (a menos de 1 centavo)", () => {
    for (const salario of [141200, 300000, 765432]) {
      const simples = valorHoraCentavos(salario, 220);
      const dobro = valorHoraCentavos(salario * 2, 220);
      expect(Math.abs(dobro - simples * 2)).toBeLessThanOrEqual(1);
    }
  });
  it("golden: valores conhecidos de valor-hora e formatação", () => {
    expect(valorHoraCentavos(220000, 220)).toBe(1000);
    expect(formatarBRL(1000)).toContain("10,00");
    expect(totalHoraExtraCentavos(220000, 220, 50, 60)).toBe(1500);
  });
  it("combinatorial: adicional × minutos nunca gera total negativo nem decrescente", () => {
    for (const adicional of [50, 100]) {
      let anterior = -1;
      for (const minutos of [0, 30, 60, 120, 480]) {
        const total = totalHoraExtraCentavos(300000, 220, adicional, minutos);
        expect(total).toBeGreaterThanOrEqual(anterior);
        anterior = total;
      }
    }
  });
});
