# Site institucional do WeGIA

Página única e estática que apresenta o WeGIA (Web Gerenciador para Instituições Assistenciais) para ONGs interessadas.

## Estrutura

```
index.html          página única
js/main.js          melhorias opcionais (o site funciona sem ele)
css/style.css       estilos próprios (variáveis CSS, mobile first)
assets/img/         imagens (favicon.svg)
README.md           este arquivo
```

## Como abrir

Abra `index.html` no navegador. Não há etapa de build.

## Como editar

- Textos: `index.html`. Cada seção começa com um comentário numerado (`<!-- 1. Apresentação -->` …).
- Cores, espaçamento e tipografia: variáveis no topo de `css/style.css` (`:root`).
- Pendências: procure `TODO:` no `index.html`. Quando a informação for confirmada, atualize o texto, apague o comentário `TODO` e o parágrafo `<p class="pendente">` logo abaixo dele.

## Como publicar no GitHub Pages

1. Envie os arquivos para um repositório no GitHub.
2. Em **Settings → Pages**, escolha **Deploy from a branch**, a branch `main` e a pasta `/ (root)`.
3. Depois de publicado, preencha `og:url` no `<head>` com o endereço final.

## Dependências

| Dependência | Motivo |
|---|---|
| Google Fonts – Atkinson Hyperlegible (400 e 700) | Fonte projetada para alta legibilidade, adequada a um público amplo. Se não carregar, o site usa a fonte do sistema. |
| Player do YouTube (youtube-nocookie.com) | Vídeo de apresentação incorporado. É o único JavaScript, e roda só dentro do iframe. |

Nenhum framework CSS foi usado. A página é pequena e o CSS próprio (sem JavaScript) cobre menu, acordeão e grades com `<details>`/`<summary>`, Flexbox e Grid. Isso evita uma dependência extra e a necessidade de sobrescrever estilos de terceiros.

## Prints dos módulos

Cada cartão da seção "O que o sistema faz" abre um painel (atributo `popover`, sem JavaScript) com o print e os detalhes do módulo. Para colocar um print:

1. Os prints estão em `assets/img/modulos/` (Pessoas tem três: atendido, funcionário e voluntário). Use sempre dados fictícios.
2. Para trocar um print, substitua o arquivo mantendo o mesmo nome.

## Pendências (informação a confirmar)


Todas aparecem na página com o aviso “Informação a confirmar” e no HTML com `<!-- TODO: ... -->`.

1. `og:url` e imagem Open Graph (`assets/img/og-wegia.png`, 1200×630). — `<head>`

O código promocional da Linode **não** deve ser publicado na página, no HTML, em comentários nem no repositório.

## Checklist

### Seções (ordem atual)

| # | Seção | Onde |
|---|---|---|
| 1 | Slogan / apresentação | `#apresentacao` |
| 2 | O que é: projeto, universidade, história e vídeo | `#o-que-e` (vídeo em `#video`) |
| 3 | Para quem é | `#por-que` |
| 4 | Quem usa (instituições participantes) | `#instituicoes` |
| 5 | O que o sistema faz, com a demonstração embaixo | `#software` › `#demonstracao` |
| 6 | Como adotar: Quanto custa, Licenciamento, Suporte › Convênio, Custo de hospedagem › Teste por 60 dias | `#como-adotar` |
| 7 | Processo de adesão | `#adesao` |
| 8 | Perguntas frequentes | `#perguntas` |
| 9 | Contato | `#contato` |

### Regras de conteúdo

- [x] Software × Projeto diferenciados logo no início, com títulos, selos e cores distintos (verde-petróleo = Software; terracota = Projeto) — `.duas-coisas`.
- [x] Suporte sem responsabilidade pela hospedagem definitiva — `#hospedagem`, `#suporte`, FAQ.
- [x] 60 dias apresentados como experimentação, não hospedagem permanente — `#experimentacao`, FAQ.
- [x] “Seguro contra acidentes pessoais” (nunca “seguro de vida”) — `#parceria`, FAQ.
- [x] Sem quantidade de estagiários, prazo de atendimento ou disponibilidade imediata — `#parceria` (nota), FAQ.
- [x] Apenas regras do estágio obrigatório.
- [x] Trabalho dos estagiários no WeGIA não apresentado como cláusula do convênio — nota em `#parceria`.
- [x] Código da Linode não publicado; aviso de serviço de terceiros — `#experimentacao`.
- [x] Licença: GNU GPL, confirmada pela equipe. O `LICENSE` e o README do repositório ainda indicam CC BY 4.0 e devem ser atualizados.
- [x] Nenhum dado pessoal ou da instituição do modelo de convênio; nenhum documento de parceiro copiado.
- [x] Nada inventado: módulos conferidos em `web/html/menu.php` e README da master (2026-12-01); demais itens marcados como pendentes.

### Técnica e acessibilidade

- [x] Só HTML5 e CSS3; nenhum JavaScript próprio.
- [x] Mobile first: base a partir de 320px; ampliações só com `min-width: 48rem` e `min-width: 64rem`.
- [x] Flexbox, Grid e unidades relativas; sem rolagem horizontal.
- [x] Menu com âncoras sem JS: `<details>`/`<summary>` no celular, lista horizontal a partir de 64rem.
- [x] Áreas de toque de pelo menos 44×44px (`--toque: 2.75rem`).
- [x] Responsabilidades em grade que empilha no celular (não há tabela).
- [x] `lang="pt-BR"`, meta viewport, `<title>`, meta description, Open Graph.
- [x] Link “Pular para o conteúdo”, foco visível (`:focus-visible`), hierarquia h1 → h2 → h3, `alt` vazio no ícone decorativo.
- [x] Contraste AA nas combinações de cor usadas (texto principal ≈ 15:1; cor do Software sobre branco ≈ 7:1; avisos ≈ 7:1).
- [x] `prefers-reduced-motion` respeitado.
- [x] Variáveis CSS para cores, espaçamento e tipografia.

### Testes a repetir antes de publicar

- [ ] Visualizar em 320px, 768px e 1280px (DevTools do navegador).
- [ ] Validar HTML em https://validator.w3.org/ e CSS em https://jigsaw.w3.org/css-validator/.

## JavaScript (js/main.js)

Melhorias progressivas; sem JavaScript, o site funciona como antes.

1. Revela elementos ao rolar em todos os navegadores.
2. Destaca no menu (e nos pontos de "Como implantar") a parte que está na tela.
3. Fecha o menu do celular ao escolher um item, com Esc ou ao tocar fora.
4. Adiciona setas e pontos à galeria do módulo Pessoas (também funciona com ← →).
