# Portfólio de Marcos Vinicius (MarcosVxn)

Back-end & AI Engineering. Página única em Astro, TypeScript e CSS. A animação usa só GSAP com ScrollTrigger.

## Como rodar

Precisa de Node 22.23.4 ou mais novo.

```powershell
npm install
```

```powershell
npm run dev
```

O site abre na porta 4321 da sua máquina.

| Comando | O que faz |
|---|---|
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Serve o que está em `dist/` |
| `npm run check` | Verifica os tipos |
| `npm run hands` | Baixa as gravuras do Rijksmuseum e refaz as mãos do hero |
| `npm run grain` | Refaz o tile de grão |

## Publicação

Cada push no `main` publica o site em https://marcosvxn.com pelo GitHub Actions (`.github/workflows/deploy.yml`).

## Onde mexer

| Para mudar | Arquivo |
|---|---|
| Projetos | `src/components/Projects.astro`, lista `projects` |
| Stack | `src/components/Stack.astro`, lista `blocks` |
| Ícones da Stack | `src/components/icons.ts` |
| Formação e radar de 2027 | `src/components/Education.astro` |
| E-mail e links de contato | `src/components/Contact.astro` |
| Fio da margem | `src/components/Thread.astro`. O trecho final fica em `Contact.astro` |
| Topo e rodapé | `src/components/Topbar.astro` e `src/components/Footer.astro` |
| Aranha | `src/assets/spider.svg`. Para usar PNG ou WebP, veja o comentário em `Contact.astro` |
| Texto do hero e posição das mãos | `src/components/Hero.astro` |
| Domínio | `astro.config.mjs`, `public/CNAME`, `public/robots.txt` e `public/sitemap.xml` |
| Imagem de compartilhamento | `public/og.jpg`, uma captura do hero em 1200×630 |
| Cores, fontes e tamanhos | `src/styles/global.css` |
| Animações | `src/scripts/motion.ts` |

As decisões visuais estão em `DESIGN.md`.

## Créditos das gravuras

As duas são do Rijksmuseum e estão em domínio público (Public Domain Mark 1.0). Detalhes em `src/assets/hero/CREDITS.md`.

- **Mão esquerda:** [Tekenvoorbeelden van armen en benen](https://www.rijksmuseum.nl/nl/collectie/object/Tekenvoorbeelden-van-armen-en-benen--97239db49782af806de445c02024ee5c), Pieter de Jode (I), 1629.
- **Mão direita:** [Anatomie van de arm, de hand en de schouder](https://www.rijksmuseum.nl/nl/collectie/object/Anatomie-van-de-arm-de-hand-en-de-schouder--6146ccf6e16814ddda9ed916d4780109), Jacob van der Schley, a partir de desenho de Petrus Camper, 1762.

A aranha e o favicon foram desenhados para este site.

## Créditos dos ícones

- [Simple Icons](https://simpleicons.org) 16.42.0, CC0 1.0.
- Java, MySQL, Docker e AWS: [Devicon](https://devicon.dev) 2.17.0, [licença MIT](https://github.com/devicons/devicon/blob/v2.17.0/LICENSE), © 2015 konpa.
- Agentes de IA e RAG: conceitos sem logo, desenhados para este site.

As marcas pertencem aos seus donos e aparecem só para identificar a tecnologia.

## Pendente

- **Testar em um celular de verdade.** A verificação usou o Chrome com tela de celular simulada. Falta conferir toque, barra de endereço e fluidez em um aparelho, e o Safari.
- **Conferir o link do LinkedIn.** O site bloqueia verificação automática (resposta 999). Os outros links responderam em 31/12/2026.
- **Endereço do site.** Sem domínio definido, a página não tem URL canônica nem imagem de prévia para redes sociais.
