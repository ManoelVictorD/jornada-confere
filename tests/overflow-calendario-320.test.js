// @vitest-environment node
// Regressao AUD-02 21/12/2026: em 320px a coluna "dom" do calendario
// vazava ate 331px (overflow de 11px): repeat(7, 1fr) usa o minimo de
// conteudo do botao do dia ("folga" + padding) como piso da coluna.
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../src/styles.css", import.meta.url), "utf8");
const js = readFileSync(new URL("../src/main.js", import.meta.url), "utf8");
describe("overflow horizontal em 320px (calendario)", () => {
  it("calendario usa colunas minmax(0, 1fr)", () => {
    expect(css).toContain("grid-template-columns: repeat(7, minmax(0, 1fr))");
    expect(css).not.toContain("repeat(7, 1fr)");
  });
  it("tabelas em regiao rolavel focavel nomeada, sem display:block", () => {
    expect(css).not.toContain("table{display:block");
    expect(css).toContain(".tabela-rolagem{overflow-x:auto;max-width:100%}");
    expect(js).toContain("tabelaRolavel(tabela, 'Tabela de semanas");
  });
  it("main reserva altura para o rodape nao saltar (CLS AUD-04)", () => {
    expect(css).toMatch(/main \{[^}]*min-height: 100svh/);
  });
  it("dia e cabecalho podem encolher abaixo do conteudo", () => {
    expect(css).toMatch(/\.dia \{[^}]*min-width: 0/);
    expect(css).toMatch(/\.calendario \.cab \{[^}]*min-width: 0/);
  });
});
