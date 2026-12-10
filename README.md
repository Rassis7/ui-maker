# Giro UI Maker

Protótipo navegável das telas do app Giro, com uma visão individual das telas, a jornada completa e um fluxo móvel para testar as interações.

> No [confluence](https://pitstoplabs.atlassian.net/wiki/spaces/PL/pages/8224769/UI+Maker) temos um tutorial de como usar as skills para gerar e modificar as telas

# ⚠️🚨 Instalar Superpowers

É necessário ter instalado o superpowers para funcionar a skill `giro-screen-work`  
Para poder instalar ele, olhe no [repositório oficial do Superpowers](https://github.com/obra/superpowers) como fazer em seu code agent

## Telas e fluxo

- [`index.html`](index.html): navegue pelas telas individualmente.
- [`journey.html`](journey.html): consulte as etapas e a jornada ponta a ponta.
- [`flow.html`](flow.html): teste o fluxo em uma moldura de celular.
- [`screens/`](screens/): fontes canônicas das telas HTML.
- [Guia visual do Giro](.agents/docs/giro_design_system.md): cores, tipografia, espaçamento, componentes e tom de voz.

## Criar ou alterar telas

Use a skill local [giro-screen-work](.agents/skills/giro-screen-work/SKILL.md) ao trabalhar em uma tela. Ela orienta o agente a:

1. Identificar cada tela afetada e classificar cada uma como nova ou existente.
2. Definir a etapa da jornada e se ela é nova ou existente.
3. Registrar a navegação de entrada — tela de origem e ação que leva até a tela — ou indicar que não há entrada.
4. Registrar a navegação de saída — tela de destino e ação que leva até ela — ou indicar que não há saída.
5. Consultar o guia do Giro e as telas atuais antes de propor mudanças.

Para decisões novas de layout, interação, responsividade ou acessibilidade, a skill usa também [UI/UX Pro Max](.agents/skills/ui-ux-pro-max/SKILL.md). As recomendações dessa skill são adaptadas ao guia e aos padrões existentes do Giro.

Depois de esclarecer o escopo da tela e suas conexões, o fluxo do projeto usa `$product-engineering` e as skills aplicáveis do Superpowers para planejar, implementar e verificar o trabalho.

## Executar o protótipo

Na raiz do repositório:

```bash
npm ci
npm start
```

Abra <http://127.0.0.1:4173> no navegador. O servidor local é definido no script `start` do `package.json`.
