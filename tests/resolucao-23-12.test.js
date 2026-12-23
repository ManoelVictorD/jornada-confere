// Resolucao integral 23/12/2026: fecha a camada Pentest que estava
// como GAP nomeado na docs/MATRIZ-TESTES.md com teste adversario real
// na suite do CI, mais ESP-16 (forced-colors) e ESP-20 (runbook).
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { auditarHolerite } from "../src/lib/jornada.js";
import { importarJSON, normalizarAuditoria } from "../src/lib/store.js";
import {
  parseData, parseDivisor, parseDuracaoMinutos, parsePercentual,
  parseValorCentavos, textoSeguro,
} from "../src/lib/validators.js";

const ler = (p) => readFileSync(p, "utf8");

describe("Pentest: entrada hostil nunca vira valor, HTML nem prototipo", () => {
  it("parsers rejeitam injecao, notacao cientifica e absurdos", () => {
    for (const hostil of [
      "<script>alert(1)</script>", "1e9", "1; DROP TABLE", "NaN",
      "Infinity", "-100", "999999999999999999999", "1.000,00,00", "",
      null, undefined, {}, [],
    ]) {
      expect(parseValorCentavos(hostil)).toBeNull();
    }
    expect(parseDivisor("220 OR 1=1")).toBeNull();
    expect(parsePercentual("50%<img src=x>")).toBeNull();
    expect(parseDuracaoMinutos("-99999")).toBeNull();
    expect(parseData("2026-02-31")).toBeNull();
    expect(parseData("'; DROP TABLE auditorias; --")).toBeNull();
  });

  it("importacao JSON hostil e filtrada item a item, sem lancar", () => {
    const hostil = JSON.stringify([
      { salarioCentavos: 300000, divisorAntes: 220, divisorDepois: 210,
        adicionalPct: 50, minutosAntes: 600, minutosDepois: 600,
        rotulo: "<script>alert(1)</script>", "__proto__": { poluido: true } },
      { salarioCentavos: "3000", divisorAntes: 220 },
      null, 42, "texto", [],
      { salarioCentavos: -1, divisorAntes: 220, divisorDepois: 210,
        adicionalPct: 50, minutosAntes: 0, minutosDepois: 0 },
    ]);
    const itens = importarJSON(hostil);
    expect(itens.length).toBe(1);
    expect({}.poluido).toBeUndefined();
    expect(itens[0].rotulo).not.toContain("\u0000");
    expect(importarJSON("nao e json")).toEqual([]);
    expect(importarJSON("x".repeat(200001))).toEqual([]);
    expect(importarJSON(null)).toEqual([]);
  });

  it("textoSeguro remove controle e respeita o teto", () => {
    expect(textoSeguro("a\u0000b\u001fc")).toBe("abc");
    expect(textoSeguro("x".repeat(1000), 80).length).toBe(80);
    expect(textoSeguro(42)).toBe("");
  });

  it("auditoria com valores extremos nao gera NaN nem Infinity", () => {
    const r = auditarHolerite({
      salarioCentavos: 300000, divisorAntes: 220, divisorDepois: 210,
      adicionalPct: 50, minutosAntes: 600, minutosDepois: 600,
    });
    expect(r).not.toBeNull();
    const texto = JSON.stringify(r);
    expect(texto).not.toContain("NaN");
    expect(texto).not.toContain("Infinity");
    expect(normalizarAuditoria(null)).toBeNull();
    expect(normalizarAuditoria([])).toBeNull();
  });

  it("interface sem innerHTML dinamico com dado do usuario", () => {
    const app = ler("src/main.js");
    expect(app).not.toMatch(/\.innerHTML\s*=\s*[^"']*\+/);
  });
});

describe("ESP-16 cores forcadas e ESP-20 runbook", () => {
  it("forced-colors substancial com cores do sistema e foco visivel", () => {
    const css = ler("elevacao-a11y.css");
    expect(css).toContain("@media (forced-colors: active)");
    const bloco = css.slice(css.indexOf("@media (forced-colors: active)"));
    expect(bloco.length).toBeGreaterThan(700);
    for (const trecho of [
      "background: Canvas", "color: CanvasText", "color: LinkText",
      "background: ButtonFace", "color: GrayText", ":focus-visible",
      "outline: 3px solid Highlight", "forced-color-adjust: auto",
    ]) {
      expect(bloco).toContain(trecho);
    }
    expect(css).not.toContain("forced-color-adjust: none");
  });

  it("RUNBOOK completo, sem travessao e sem URL de canario", () => {
    const rb = ler("RUNBOOK.md");
    for (const secao of ["## Escopo", "## Subida local", "## Publicação",
      "## Saúde e verificação", "## Incidente", "## Rollback",
      "## Contatos e papéis"]) {
      expect(rb).toContain(secao);
    }
    expect(rb).not.toContain("\u2014");
    expect(rb.toLowerCase()).not.toContain("canarytoken");
  });
});
