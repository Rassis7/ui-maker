---
name: "Giro — Design System"
description: "Identidade visual moderna, minimalista e premium para o Giro, unindo a sofisticação de uma fintech à praticidade do cuidado automotivo."
---

## Overview

O **Giro** ("Seu carro em dia. Sua vida em movimento.") é um assistente pessoal para gestão e manutenção preventiva de veículos, projetado para proprietários comuns que buscam clareza, confiança e tranquilidade sem jargões mecânicos.

A estética combina a **precisão limpa de uma fintech moderna** com a **organização prática de um assistente de cuidados pessoais**. A interface prioriza leitura imediata em poucos segundos: espaçamento generoso, tipografia nítida com números tabulares, uso disciplinado de cor semântica (sempre acompanhada de ícones e rótulos) e zero ruído administrativo ou gradientes exagerados.

## Colors

A paleta é ancorada no **Azul Petróleo (`#173B4D`)** como cor de identidade, equilibrado pelo **Azul Médio (`#287CA5`)** para ações de destaque e links interativos, sobre fundos claros e arejados (`#F5F7F9` e `#FFFFFF`).

- **Identidade e Ação:** `primary` (`#173B4D`) para marca, cabeçalhos de destaque e navegação ativa; `secondary` (`#287CA5`) para ações secundárias e acentos interativos.
- **Estados Semânticos (sempre com ícone e texto):** `accent` (`#32B67A`) indica situações positivas ("Em dia"); `warning` (`#E8A63A`) indica atenção ("Próxima"); `danger` (`#D95D5D`) indica situações vencidas ("Vencida"); `neutral-container` (`#EFF1F3`) indica itens sem histórico suficiente ("Sem registro"), evitando falso alarme.
- **Superfícies e Texto:** `background` (`#F5F7F9`) para o canvas da aplicação, `surface` (`#FFFFFF`) para cards elevados com borda sutil `outline` (`#E6EBEF`), `on-surface` (`#202A32`) para leitura principal e `on-surface-variant` (`#5A6570`) para metadados e textos auxiliares.

```yaml
colors:
  primary: "#173B4D"
  on-primary: "#FFFFFF"
  primary-container: "#E3F3FF"
  on-primary-container: "#173B4D"
  secondary: "#287CA5"
  on-secondary: "#FFFFFF"
  secondary-container: "#E4F3FF"
  on-secondary-container: "#0E3446"
  accent: "#32B67A"
  on-accent: "#0D2B1D"
  accent-container: "#E7F7EF"
  on-accent-container: "#145336"
  warning: "#E8A63A"
  on-warning: "#202A32"
  warning-container: "#FEF5E5"
  on-warning-container: "#6E4706"
  danger: "#D95D5D"
  on-danger: "#171F25"
  danger-container: "#FBECEC"
  on-danger-container: "#7A1F1F"
  background: "#F5F7F9"
  on-background: "#202A32"
  surface: "#FFFFFF"
  on-surface: "#202A32"
  on-surface-variant: "#5A6570"
  surface-container-low: "#F5F7F9"
  surface-container: "#EFF1F3"
  surface-container-high: "#E6EBEF"
  neutral-container: "#EFF1F3"
  on-neutral-container: "#444749"
  outline: "#E6EBEF"
  outline-strong: "#C2C7CC"
```

## Typography

O sistema adota **Manrope** para títulos, saudações e valores de destaque (trazendo personalidade geométrica acolhedora e moderna) e **Inter** para textos corridos, rótulos, badges e valores financeiros/métricos com `tabular-nums` para alinhamento perfeito.

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  metric-lg:
    fontFamily: "Manrope"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.3px
    fontFeature: "'tnum' on, 'lnum' on"
  metric-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: -0.2px
    fontFeature: "'tnum' on, 'lnum' on"
```

## Layout & Spacing

O aplicativo segue um layout **mobile-first** fluido com referência de **390 × 844 px**, respeitando áreas seguras superiores e inferiores e mantendo a barra de navegação inferior fixa (`Bottom Navigation`). A escala de espaçamento é estritamente baseada em múltiplos de **4px** e **8px**, com margens laterais consistentes de `20px` (`page-margin`) e separação generosa entre blocos para facilitar a leitura rápida.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 20px
  2xl: 24px
  section: 28px
  page-margin: 20px
```

## Elevation & Depth

A hierarquia visual combina **camadas tonais claras** (`background` `#F5F7F9` contrastando com `surface` `#FFFFFF`) e **bordas sutis** (`1px solid #E6EBEF`) com sombras ambientais extremamente discretas (`0 2px 8px rgba(23, 59, 77, 0.04)` nos cards principais e `0 6px 16px rgba(23, 59, 77, 0.10)` no botão de ação principal). Evitamos sombras pesadas, glassmorphism ou brilhos artificiais.

## Shapes

As formas equilibram precisão técnica e acolhimento humano: cantos bem arredondados nos cards principais (`16px` / `20px`) e botões (`14px`), e cantos suaves em pílula (`9999px`) para badges de status e indicadores compactos. Quando um elemento arredondado está dentro de um card com padding, o raio interno reduz proporcionalmente (`12px` dentro de `16px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 14px
  lg: 16px
  xl: 20px
  full: 9999px
```

## Motion & Micro-interaction

As transições são rápidas, precisas e sem exageros decorativos. Toques em cards, abas e botões respondem em `120ms` com leve feedback de escala ou cor, enquanto modais e folhas de detalhes entram com desaceleração suave em `240ms`. Nada pulsa ou gira em loop contínuo.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tom de voz:** Claro, próximo, preventivo e tranquilo — nunca alarmista nem técnico demais. Ex.: *"Não deixe passar o momento certo."* em vez de *"Alertas críticos de manutenção pendentes"*.
- **Capitalização:** Sentence case em títulos, botões e rótulos (*"Cuidados com seu carro"*, *"Registrar manutenção"*).
- **Terminologia:** Usar *"cuidados"* ou *"manutenção"* no lugar de termos mecânicos complexos; *"Sem registro"* sempre deixa claro que falta histórico, não que está atrasado.
- **Números e moeda:** Padrão brasileiro com `tabular-nums`: quilometragem com ponto (`48.500 km`), valores em reais (`R$ 680,00`), prazos claros (`1.500 km`, `60 dias`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

## Do's and Don'ts

- **Fazer:** Usar `primary` (`#173B4D`) como cor de identidade, combinar cor + ícone + rótulo curto em todo status, manter espaço em branco generoso entre seções e usar `tabular-nums` em quilometragem e moeda.
- **Evitar:** Aparência de painel administrativo/corporativo, excesso de bordas ou cards aninhados, gradientes exagerados, visual agressivo/esportivo, ilustrações infantis ou emojis no lugar de ícones.
