---
name: MarcosVxn
description: Portfólio em linguagem dark gothic, zine punk e HQ, em nanquim sobre preto.
colors:
  ink: "#070607"
  ink-plum: "#130710"
  plum: "#2A1326"
  blood: "#8E0303"
  bone: "#E8E2D4"
  ash: "#A8A199"
  blood-text: "#D8555A"
  plum-text: "#A98BB8"
typography:
  display:
    fontFamily: "'Grenze Gotisch Variable', serif"
    fontSize: "clamp(min(3.5rem, 17vw), 8.5vw, 7rem)"
    fontWeight: 700
    lineHeight: 1
  title:
    fontFamily: "'Grenze Gotisch Variable', serif"
    fontSize: "clamp(2rem, 3.4vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1
  lead:
    fontFamily: "'Archivo Variable', sans-serif"
    fontSize: "clamp(1.1875rem, 1.7vw, 1.5rem)"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "'Archivo Variable', sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  caption:
    fontFamily: "'Archivo Variable', sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0.03em"
    fontVariation: "'wdth' 70"
rounded:
  none: "0"
spacing:
  gutter: "clamp(12px, 1.6vw, 24px)"
---

# DESIGN.md

## Overview

Uma página de HQ impressa barato: preto cheio, traço de nanquim em osso, um vermelho que só aparece onde algo se rompe. O clima vem do blackletter, da gravura anatômica e do papel rasgado.

A ousadia fica em um lugar só: o hero, com duas mãos de gravura que se separam e um fio de sangue que arrebenta entre elas. O resto da página é quieto e legível, porque o recrutador precisa de 10 segundos.

**Motivo.** Teia em linha de nanquim nas divisórias e uma aranha pequena e original, em SVG com hachura, no contato. Nada lembra o Homem-Aranha: sem máscara, emblema ou padrão de traje.

## Colors

Proporção: cerca de 72% ink, 18% bone, 7% blood, 3% plum.

| Token | Uso |
|---|---|
| `--ink` | Fundo da página |
| `--ink-plum` | Fundo de painéis secundários |
| `--plum` | Pequenas áreas chapadas |
| `--blood` | Preenchimento, fio, sombra sólida. Nunca texto sobre ink |
| `--bone` | Texto principal, traço, bordas, folhas de papel |
| `--ash` | Texto secundário sobre ink |
| `--blood-text` | Vermelho para texto sobre ink e ink-plum |
| `--plum-text` | Roxo para texto sobre ink, ink-plum e plum |

Contraste medido (WCAG, mínimo de 4.5:1 para todo texto):

| Texto | ink | ink-plum | plum | blood | bone |
|---|---|---|---|---|---|
| bone | 15.66 | 15.26 | 13.33 | 7.51 | |
| ash | 7.92 | 7.72 | 6.74 | 3.80 ✕ | 1.98 ✕ |
| blood-text | 5.17 | 5.04 | 4.40 ✕ | 2.48 ✕ | 3.03 ✕ |
| plum-text | 6.81 | 6.64 | 5.80 | 3.27 ✕ | 2.30 ✕ |
| ink | | | | 2.08 ✕ | 15.66 |
| blood | 2.08 ✕ | 2.03 ✕ | 1.77 ✕ | | 7.51 |

Consequências: sobre `--blood` só entra `--bone`. Sobre `--bone` só entram `--ink`, `--ink-plum`, `--plum` e `--blood`. `--blood-text` não entra em `--plum`.

## Typography

- **Grenze Gotisch:** nome, títulos de seção e nomes de projeto. Sempre em caixa mista, porque blackletter em caixa alta não se lê.
- **Archivo:** todo o resto. Legendas (stack do projeto, período, papel) em caixa alta condensada, `wdth` 62 a 75.
- **Escala:** cinco degraus (`--text-display`, `--text-title`, `--text-lead`, `--text-body`, `--text-caption`). Só o nome do hero foge deles: é medido em `vw` para caber entre as pontas dos dedos.
- Corpo de pelo menos 16px e medida de até 68 caracteres. Nenhum texto abaixo de 14px.

## Layout

Página única. Os projetos formam uma página de HQ: painéis de tamanhos diferentes, separados por sarjetas de 12 a 24px. O InduTime é o maior.

```
DESKTOP                                 CELULAR
┌───────────────────────────────┐       ┌─────────┐
│ mão ⟶    MarcosVxn    ⟵ mão  │       │    ⟵ mão│
│           links               │       │MarcosVxn│
├────── teia ───────────────────┤       │mão ⟶    │
│ ┌─────────────────┐ ┌───────┐ │       ├─────────┤
│ │ InduTime        │ │ Rolls │ │       │InduTime │
│ │                 │ │ Metal │ │       ├─────────┤
│ ├──────────────┬──┴─┴───────┤ │       │Rolls    │
│ │ Vitrinni     │ Jester     │ │       ├─────────┤
│ ├──────────┬───┴────────────┤ │       │...      │
│ │ Sense    │ FaleFácil      │ │       └─────────┘
│ └──────────┴────────────────┘ │
├──── papel rasgado (bone) ─────┤
│ Stack: duas colunas           │
│ No radar para 2027            │
├───────────────────────────────┤
│ Formação                      │
├────── teia ───────────────────┤
│ Contato            aranha     │
└───────────────────────────────┘
```

Texto alinhado à esquerda. Só o hero é centrado, porque fica entre as duas mãos.

## Elevation & Depth

Sem sombra difusa. Profundidade vem de borda de 3px em bone ou de sombra sólida deslocada. Retícula de pontos a cada 4px com `radial-gradient` e grão como tile estático, sem filtro ao vivo.

## Shapes

Sem raio. Um ou outro rasgo de papel com `clip-path` ou SVG. Hachura nas divisórias.

## Components

- **Painel:** borda de 3px em bone ou sombra sólida, nunca as duas. Hover com `translate(-4px,-4px)` e sombra `4px 4px 0 var(--blood)`, ou inversão ink/bone, ou inclinação de -0.6deg.
- **Link de ação:** `:active` com `scale(.98)` em 100ms. `:focus-visible` com contorno sólido de 3px, visível em ink e em bone.
- **Selo "em obras":** só no Jester Vision.
- **Divisória:** teia desenhada conforme o scroll.

Movimento:

- Só `transform`, `opacity`, `clip-path` e `stroke-dashoffset`. Reveals rodam uma vez.
- Hover por CSS, 140ms `cubic-bezier(.23,1,.32,1)`, só em `(hover:hover) and (pointer:fine)`.
- Hero: o CSS define o estado final e o GSAP anima a partir do inicial. Entrada de até 1.1s, que qualquer wheel, toque ou tecla conclui.
- Movimento reduzido: tudo visível, sem deslocamento e sem fio.

## Do's and Don'ts

**Fazer:** traço de gravura real em domínio público, com crédito. Um gesto forte no hero e silêncio no resto.

**Não fazer:** blur, glow, neon, gradiente decorativo, vidro fosco, spotlight no mouse, bento grid com borda cinza de 1px, raio, ícone decorativo em quadradinho, emoji, formas flutuantes, scroll-jacking, personagem, logo ou arte protegida. Inter, Geist e Poppins. Fundo #09090B ou #030712.

### Onde o pedido vence as skills

| Skill | Recomenda | Aqui |
|---|---|---|
| design-taste-frontend | Pelo menos 8 seções | As 5 do conteúdo aprovado |
| frontend-design | Evitar legendas em caixa alta | Legendas condensadas em caixa alta |
| impeccable | Evitar sombra dura deslocada | Sombra sólida no hover |
| mobile-native | `100svh` no hero | `100dvh` |
| emil-design-eng | `:active` com scale .97 em 160ms | scale .98 em 100ms |
