# Privacidade — Jornada Confere — sua escala e seu holerite de dezembro já estão na jornada de 42h?

- **Telemetria de terceiros: nenhuma.** Sem analytics, pixel ou fonte
  externa rastreável na demonstração.
- **Dado local fica local.** O que a interface guarda no navegador
  (localStorage/IndexedDB, quando usa) serve só ao funcionamento no
  próprio dispositivo, com expiração e caminho de apagar/exportar na
  própria interface quando há dado do usuário.
- **Minimização:** só o campo necessário à tarefa; nada de CPF, senha
  ou dado sensível em log, URL ou armazenamento em claro.
- **Base legal e finalidade:** execução da tarefa pedida pelo usuário;
  nenhum compartilhamento com terceiros além do serviço que o próprio
  usuário configurar explicitamente.
- **Direitos:** apagar os dados locais do navegador encerra o
  tratamento local; dúvidas pelo canal do SECURITY.md.

## Encarregado pelo tratamento, artigo 41 da LGPD, registro de 2026-12-28

O fluxo real deste produto é local: salário, escala, folgas e minutos de hora extra são digitados na página, calculados no navegador e guardados só no armazenamento local do aparelho de quem usa. Nada disso é enviado a servidor do projeto, e não há conta, telemetria nem compartilhamento.

Encarregado indicado para este repositório: o mantenedor do projeto, conta ManoelVictorD no GitHub, no papel de canal de comunicação com titulares e com a ANPD para este produto. Canal real já existente: issue pelos templates do repositório, conforme o SUPPORT.md, sem dado pessoal, sem holerite e sem print com salário na issue. Tema sensível ou falha de segurança segue o canal privado do SECURITY.md, nunca issue pública.

Como o tratamento acontece no aparelho, apagar os dados locais do navegador encerra o tratamento; o encarregado não tem cópia para entregar, corrigir ou excluir.
