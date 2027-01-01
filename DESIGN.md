---
name: MarcosVxn
description: Portfólio em linguagem dark gothic, zine punk e HQ, em nanquim sobre preto.
colors:
  bg-ink: "#080708"
  surface-soot: "#141114"
  border-gutter: "#2B2428"
  text-bone: "#E8E2D8"
  text-ash: "#A69E96"
  accent-crimson: "#8F161E"
  accent-crimson-ink: "#C9363F"
  accent-plum: "#4A2347"
  accent-plum-ink: "#A785A6"
  bridge-wine: "#5B1F33"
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
  label:
    fontFamily: "ui-monospace, 'Cascadia Mono', Consolas, monospace"
    fontSize: "0.6875rem"
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  none: "0"
spacing:
  gutter: "clamp(12px, 1.6vw, 24px)"
---

# DESIGN.md

## Overview

Uma página de HQ impressa barato: preto cheio, traço de gravura em osso, carmesim só onde algo se rompe ou pede ação. O clima vem do blackletter, da gravura anatômica e do papel rasgado.

Posicionamento: Back-end & AI Engineering (Java, Spring Boot & Sistemas).

A ousadia fica em um lugar só: o hero, com duas mãos de gravura e um fio tenso entre elas. O resto da página é quieto e legível, porque o recrutador precisa de 10 segundos.

**Motivo.** Um fio só amarra a página. Ele estica entre as mãos do hero e arrebenta; no mesmo ponto começa a descer pela margem direita, a partir da marca de registro, dobra na borda rasgada do Contato e termina com uma viúva-negra original em linha branca de xilogravura. Ela desce pela margem à vista o tempo todo, com as pernas recolhidas ao longo do fio, e só cresce e abre as pernas no Contato. Sem teia. Nada lembra o Homem-Aranha: sem máscara, emblema ou padrão de traje.

## Colors

Proporção: cerca de 75% neutros escuros, 15% carmesim, 10% ameixa e ponte. Papel claro em área grande só no InduTime.

| Token | Uso |
|---|---|
| `--bg-ink` | Fundo da página, ladrilho dos ícones |
| `--surface-soot` | Painéis escuros, Stack e Contato |
| `--border-gutter` | Borda de painel, marcas de registro, sombra dos ícones em repouso |
| `--text-bone` | Texto principal, traço, folha do InduTime |
| `--text-ash` | Texto secundário sobre ink e soot |
| `--accent-crimson` | Preenchimento: etiqueta, botão principal, rasgo, sombra do InduTime, selo |
| `--accent-crimson-ink` | Traço: o fio, sublinhado, ponto de status, ampulheta. Nunca texto |
| `--accent-plum` | Fundo do radar e sombra do nome |
| `--accent-plum-ink` | Rótulos discretos sobre ink e soot |
| `--bridge-wine` | Ponte entre carmesim e ameixa, para quando os dois precisarem se encontrar. Ainda sem uso |

Carmesim e ameixa não dividem o mesmo bloco. A exceção é o hero: etiqueta carmesim acima do nome com sombra ameixa.

Contraste medido (WCAG, mínimo de 4.5:1 para texto e 3:1 para traço):

| Texto | bg-ink | surface-soot | accent-crimson | accent-plum | text-bone |
|---|---|---|---|---|---|
| text-bone | 15.61 | 14.55 | 7.08 | 10.05 | |
| text-ash | 7.62 | 7.10 | 3.46 ✕ | 4.90 | 2.05 ✕ |
| accent-plum-ink | 6.27 | 5.85 | 2.85 ✕ | 4.04 ✕ | 2.49 ✕ |
| accent-crimson-ink | 3.91 ✕ | 3.65 ✕ | 1.77 ✕ | 2.52 ✕ | 3.99 ✕ |
| bg-ink | | | 2.20 ✕ | 1.55 ✕ | 15.61 |
| accent-crimson | 2.20 ✕ | 2.05 ✕ | | 1.42 ✕ | 7.08 |

Consequências: `--accent-crimson-ink` passa como traço, não como texto. Sobre `--accent-plum` os rótulos são `--text-bone`. Sobre `--text-bone` só entram `--bg-ink` e `--accent-crimson`.

## Typography

- **Grenze Gotisch:** nome, títulos de seção e nomes de projeto. Sempre em caixa mista, porque blackletter em caixa alta não se lê.
- **Archivo:** todo o resto. Legendas (stack do projeto, período, papel) em caixa alta condensada, `wdth` 62 a 75.
- **Mono do sistema:** GitHub e LinkedIn no hero e o nome sob os ícones da Stack. Nenhum arquivo de fonte a mais.
- **Escala:** cinco degraus (`--text-display`, `--text-title`, `--text-lead`, `--text-body`, `--text-caption`) e um rótulo de 11px (`--text-label`), só para o nome sob os ícones. O nome do hero foge deles: é medido em `vw` para caber entre as pontas dos dedos. Em Projetos, o título da seção usa 1,2 vez o `--text-display`, e o do InduTime escala com a largura da página de HQ (`cqi`).
- Corpo de pelo menos 16px e medida de até 68 caracteres. Nenhum texto abaixo de 14px, menos o nome sob os ícones: é reforço, porque a legenda de 15px traz a informação completa.

## Layout

Página única. Os projetos formam uma página de HQ com sarjetas diagonais: InduTime à esquerda, RollsMetal e Vitrinni à direita, Jester Vision em faixa embaixo. Sense e FaleFácil ficam fora dos quadros, na linha "Arquivo anterior". As diagonais são medidas em `cqi`, então a página guarda a mesma inclinação em qualquer largura. Abaixo de 68rem os quadros empilham, com um corte leve nas divisórias.

```
DESKTOP                                 CELULAR
┌ PORTFÓLIO // N° 01 ── links ──┐       ┌─ topo ──┐
│+        etiqueta             +│       │    ⟵ mão│
│ mão ⟶   MarcosVxn     ⟵ mão  │       │── fio ──│
│    └──────── fio ───────┘     │       │MarcosVxn│
│        botão  links           │       │ botão   │
│+          ROLE               +│       │mão ⟶    │
│ Projetos                      │       ├─────────┤
│ ┌────────────────╱╱─────────┐ │       │InduTime │
│ │ InduTime      ╱╱ Rolls    │ │       ├─────────┤
│ │              ╱╱───────────┤ │       │Rolls    │
│ │             ╱╱ Vitrinni   │ │       ├─────────┤
│ ├────────────╱╱─────────────┤ │       │...      │
│ │[em obras]  Jester Vision  │ │       ├─────────┤
│ └───────────────────────────┘ │       │Arquivo  │
│ Arquivo anterior: Sense, Fale │       └─────────┘
├──── rasgo carmesim ───────────┤
│ Stack: 3 grupos de ícones     │
│ Estudando: 6 ícones           │
├──── rasgo carmesim ───────────┤
│ Formação     │ No radar 2027  │
├──── rasgo discreto ───────────┤
│ Contato            aranha     │
├───────────────────────────────┤
│ rodapé                        │
└───────────────────────────────┘
```

O fio desce a `--rail` da borda direita, dentro da margem. Fio e aranha ficam na camada 2, na frente de tudo e sem receber clique; painéis e Stack ficam em 1. Na descida a aranha tem a largura da margem, então não cobre texto, botão ou link nem sai da janela.

Texto alinhado à esquerda. Só o hero é centrado, porque fica entre as duas mãos.

## Elevation & Depth

Sem sombra difusa. Profundidade vem de borda, de sombra sólida deslocada ou de tinta: hachura diagonal fina e respingos, sem padrão de pontos. Grão como tile estático, sem filtro ao vivo.

## Shapes

Sem raio, menos no ponto de status. Rasgos de papel e contornos dos quadros com `clip-path`, calculados no build por `src/components/tear.ts`. O recorte fica nas folhas de fundo, nunca no texto. Hachura, respingo e golpe são SVGs em `src/assets/ink/`, usados como máscara e pintados com a cor do lugar.

## Components

- **Quadro:** folha soot com borda de 3 a 4px em bone, irregular. InduTime em papel, com hachura em dois cantos e um golpe carmesim na base. RollsMetal com marca-texto reto em ameixa só atrás de "Back-end". Vitrinni com hachura discreta. Jester Vision com borda de giz. Só os links são clicáveis.
- **Link de projeto:** texto com seta e traço de tinta embaixo, área de toque de 44px. No hover o traço engrossa.
- **Botão principal:** carmesim com sombra `4px 4px 0 var(--text-bone)`. No hover afunda 2px, sem transição.
- **Ícone da Stack:** ícone com o nome curto embaixo, em `--text-ash`, que passa a `--text-bone` no destaque. A legenda completa abre no hover, no foco e no toque, e a faixa embaixo de cada nome é reservada para ela. `aria-label` igual à legenda.
- **Link de ação:** `:active` com `scale(.98)` em 100ms. `:focus-visible` com contorno sólido de 3px, visível em ink e em bone.
- **Selo "em obras":** só no Jester Vision.
- **Divisória:** rasgo carmesim em volta da Stack e rasgo discreto em gutter acima do Contato.

Movimento:

- Só `transform`, `opacity`, `clip-path`. Reveals rodam uma vez.
- Quadros de Projetos chegam inteiros da lateral em 0,28s, sempre na ordem da página, quando o topo passa de 85% da janela. Travou, 0,12s depois a tinta bate: respingo do título, golpe do InduTime, marca-texto do RollsMetal, hachura do Vitrinni e selo do Jester Vision, sem elástico. Só a tinta é recortada, nunca o texto. Foco pelo teclado mostra o quadro na hora.
- Hover por CSS, 140ms `cubic-bezier(.23,1,.32,1)`, só em `(hover:hover) and (pointer:fine)`.
- Hero: o CSS define o estado final e o GSAP anima a partir do inicial. Entrada de até 1.1s, que qualquer wheel, toque ou tecla conclui. O fio estica com o scroll e arrebenta aos 30% do hero.
- Fio e aranha: uma linha do tempo só, com `scrub`. A ponta anda em velocidade constante e para quando a página para. As pernas dão o passo com o scroll, nunca sozinhas. No fim a aranha balança no máximo 2 graus. No celular é igual, na escala da margem de 16px.
- Movimento reduzido: tudo visível e sem deslocamento, com o fio inteiro parado e a aranha pendurada no Contato.

## Do's and Don'ts

**Fazer:** traço de gravura real em domínio público, com crédito. Um gesto forte no hero e silêncio no resto.

**Não fazer:** blur, glow, neon, gradiente decorativo, vidro fosco, spotlight no mouse, bento grid com borda cinza de 1px, raio, ícone decorativo, logo na cor da marca, teia em perspectiva, emoji, formas flutuantes, scroll-jacking, personagem, logo ou arte protegida. Inter, Geist e Poppins. Fundo #09090B ou #030712.

### Onde o pedido vence as skills

| Skill | Recomenda | Aqui |
|---|---|---|
| design-taste-frontend | Pelo menos 8 seções | As 5 do conteúdo aprovado |
| frontend-design | Evitar legendas em caixa alta | Legendas condensadas em caixa alta |
| impeccable | Evitar sombra dura deslocada | Sombra sólida no botão principal e nos ícones |
| mobile-native | `100svh` no hero | `100dvh` |
| emil-design-eng | `:active` com scale .97 em 160ms | scale .98 em 100ms |
