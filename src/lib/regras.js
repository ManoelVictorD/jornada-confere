// regras.js — os dados da virada de jornada, com fonte declarada.
//
// HONESTIDADE DE DADOS (invariante do projeto): só entra como "dado da
// virada" o que consta da pauta aprovada — jornada de 42h semanais com
// 2 folgas a partir de 16/12/2026 (EC 141/2026), divisor 220 → 210.
// Todo o resto (jornada anterior, adicional de hora extra, horas por
// dia, tolerância) é PARÂMETRO EDITÁVEL na interface, rotulado como
// "editável — confira na sua convenção, no seu contrato e no holerite".
// Nenhum número editável é apresentado como regra oficial, e os testes
// reprovam se um parâmetro editável perder esse rótulo na base.

export const VIRADA = Object.freeze({
  // Data em que a regra nova passa a valer (dado da pauta).
  dataISO: '2026-12-16',
  // Jornada semanal nova, em horas (dado da pauta).
  jornadaSemanalNovaHoras: 42,
  // Folgas por semana na regra nova (dado da pauta).
  folgasSemanaNova: 2,
  // Divisor do salário mensal para achar o valor-hora, antes e depois
  // da virada (dado da pauta: 220 → 210).
  divisorAntes: 220,
  divisorDepois: 210,
  fonte: 'EC 141/2026, conforme a pauta de pesquisa aprovada em 13/12/2026: '
    + 'jornada de 42h semanais com 2 folgas a partir de 16/12/2026 e divisor 220 → 210.',
  conferidoEmISO: '2026-12-15',
  avisoFonte: 'Confira o texto oficial publicado e a sua convenção coletiva: '
    + 'este app é uma simulação educativa, não uma fonte jurídica.',
});

// Parâmetros que NÃO constam da pauta: valores iniciais apenas para a
// conta rodar, sempre editáveis e rotulados na interface.
export const PARAMETROS_EDITAVEIS = Object.freeze([
  {
    id: 'jornadaSemanalAntesHoras',
    rotulo: 'Jornada semanal anterior (horas)',
    valorInicial: 44,
    nota: 'Editável — a pauta só traz o divisor anterior (220). Confira a sua jornada anterior no contrato/escala.',
  },
  {
    id: 'adicionalHoraExtraPct',
    rotulo: 'Adicional de hora extra (%)',
    valorInicial: 50,
    nota: 'Editável — confira o percentual da sua convenção coletiva e do holerite.',
  },
  {
    id: 'minutosPorDia',
    rotulo: 'Horas por dia trabalhado',
    valorInicial: 504, // 8h24 = 42h em 5 dias
    nota: 'Editável — 8h24 é só a média de 42h em 5 dias; a sua escala pode distribuir diferente.',
  },
  {
    id: 'toleranciaCentavos',
    rotulo: 'Tolerância de arredondamento (centavos)',
    valorInicial: 2,
    nota: 'Editável — diferença dentro da tolerância conta como "confere".',
  },
]);

export function parametroEditavel(id) {
  return PARAMETROS_EDITAVEIS.find((p) => p.id === id) ?? null;
}
