# Configuração aprovada de construção: Jornada Confere

Registro de 2026-12-28, prática PW.6 do NIST SSDF, para a PWA que confere escala e holerite no navegador.

## Configuração aprovada

- Runtime de construção Node maior ou igual a 24.24.0, declarado em engines do package.json, com dependências travadas no package-lock.json e instalação limpa no CI.
- Vite empacota a interface, TypeScript confere tipos sem emitir, Vitest roda a suíte com cobertura sobre src/lib e os pisos declarados no vitest.config.js.
- Stryker executa mutação sobre a lógica de jornada, e o workflow de mutação é separado do CI principal para não alongar cada push.
- Actions fixadas por SHA completo, lockfile de workflows conferido, permissões mínimas por job e nenhum segredo de construção além do token padrão do GitHub.
- Varreduras reais do CI: Gitleaks no histórico, Trivy em arquivos e lockfiles, Semgrep e CodeQL com SARIF, npm audit, ZAP contra a página publicada, Scorecard e Zizmor sobre os workflows.
- Artefato aprovado é o site estático do GitHub Pages com service worker; não há binário nem imagem de contêiner neste produto.

## Achados triados nesta passada

- Achado: scripts/serve.mjs é servidor de desenvolvimento e de checagem visual, não entra no artefato publicado. Decisão: manter fora do Pages e fora de qualquer promessa de disponibilidade.
- Achado: a cobertura mede só src/lib, então main.js e o service worker dependem de teste de interface e de console. Decisão: risco aceito e registrado, com qa-visual e console-check no CI como compensação declarada.
- Achado: nenhuma ferramenta nova foi adicionada nesta passada, porque o conjunto atual já reprova construção com segredo, dependência vulnerável ou workflow adulterado.
