# Site institucional do WeGIA

Página única e estática que apresenta o **WeGIA (Web Gerenciador para Instituições Assistenciais)** para ONGs interessadas. Ela explica o sistema, o projeto do Cefet/RJ, a parceria com estágio, a hospedagem e como aderir.

O site é um projeto separado do sistema WeGIA ([LabRedesCefetRJ/WeGIA](https://github.com/LabRedesCefetRJ/WeGIA)). Ele não usa nem altera nada do código do sistema.

- Feito só com HTML5 e CSS3, **sem nenhum JavaScript** (a única exceção é o que roda dentro do player do YouTube).
- Não tem etapa de build: basta abrir o `index.html`.
- O visual segue o site atual ([www.wegia.org](https://www.wegia.org/)): foto no topo com camada escura, faixa azul com botões, fontes Roboto e Playfair Display, ícones em círculos azuis e fundo azul-claro.

## Estrutura

```
index.html                     página única
css/style.css                  todo o CSS próprio (personalização do Pico CSS)
assets/img/logo-wegia.png      logotipo (vem do site atual)
assets/img/heroi-equipe.jpg    foto do topo (vem do site atual)
assets/img/wegia-tela-celular.png  tela inicial do sistema no celular (vem do site atual)
README.md                      este arquivo
```

## Como abrir

- **Jeito mais simples:** dê dois cliques no `index.html`. Ele abre no navegador.
- **Com servidor local (opcional):** na pasta do projeto, rode um destes comandos e acesse `http://127.0.0.1:8000`:
  - `php -S 127.0.0.1:8000`
  - `python3 -m http.server 8000`

As dependências vêm por CDN, então é preciso estar conectado à internet para ver o visual completo. Sem internet, o conteúdo continua legível, só sem o estilo do framework, os ícones e as fontes.

## Dependências (e por que cada uma)

Todas são carregadas por CDN com **versão fixa**. O `integrity` (SRI) foi incluído onde existe. Nenhum arquivo de framework foi editado, e nenhum arquivo JavaScript de framework é carregado.

| Dependência | Versão | Por quê |
|---|---|---|
| [Pico CSS](https://picocss.com/) (`pico.min.css`, jsDelivr) | 2.0.6, com `integrity` | Framework CSS único, leve e *mobile first*. Estiliza bem o HTML semântico (inclusive `<details>`/`<summary>`, tabelas e botões) sem precisar de classes nem de JavaScript. Os breakpoints dele são `min-width`. |
| [Material Design Icons](https://pictogrammers.com/library/mdi/) (`@mdi/font`, jsDelivr) | 7.4.47, com `integrity` | Mesma família de ícones do site atual (ex.: `mdi-responsive`, `mdi-school`, `mdi-account-key`). Só CSS e fonte de ícones. Os ícones são decorativos (`aria-hidden="true"`). |
| [Google Fonts](https://fonts.google.com/): Roboto e Playfair Display | CSS2 API | Mesmas fontes do site atual. A Google Fonts não oferece versão fixa nem `integrity` para o CSS das fontes. Se as fontes não carregarem, o CSS usa as fontes do sistema. |
| YouTube (`youtube-nocookie.com`) | n/a | Player do vídeo de apresentação, no modo de privacidade reforçada. |

**Imagens:** logo, foto do topo e tela do sistema foram copiados do site atual (www.wegia.org). A foto do topo é do Pixabay: "Business team meeting in office", de RonaldCandonga (https://pixabay.com/photos/job-5382501/). Ela está sob a Pixabay Content License, que permite uso gratuito sem exigir crédito; mesmo assim, o crédito aparece no rodapé. Como a foto mostra pessoas, a licença pede que ela não seja usada de forma enganosa (por exemplo, como se fossem pessoas da equipe ou de uma instituição parceira).

Se preferir não depender de CDN, baixe os arquivos para `assets/vendor/` e troque os `href` no `<head>` do `index.html`.

## Padrões visuais

Todo o visual vem das variáveis no início do `css/style.css`. Para mudar cor, espaçamento ou fonte, altere a variável, não cada regra.

- **Cores:** o azul e o vermelho do logo (`--cor-logo-*`) aparecem só em ícones e detalhes. Textos e botões usam versões mais escuras (`--cor-azul`, `--cor-vermelho`), que passam no contraste AA.
- **Tipografia:** Playfair Display nos títulos, Roboto no texto. Os tamanhos são fluidos (`clamp()`), e as linhas de texto têm no máximo cerca de 68 caracteres (`--medida`), para leitura confortável.
- **Espaçamento:** escala fixa (`--esp-1` a `--esp-6`) e espaço entre seções fluido (`--esp-secao`).
- **Componentes:** cartões com cantos arredondados e sombras suaves em 3 níveis (`--sombra-1` a `--sombra-3`), botões em formato de pílula, título de seção com um traço colorido embaixo, listas de benefícios com ícone de confirmação, avisos com ícone, etapas em linha do tempo no celular e em grade a partir do tablet, perguntas frequentes com + e −, e rodapé em colunas.
- **Movimento:** só pequenas animações ao passar o mouse; todas são desligadas para quem ativa "reduzir movimento" no sistema.
- **Fundo das seções:** alterna entre azul bem claro e branco, para separar os assuntos sem precisar de linhas.

## Como editar as pendências

Cada informação que ainda depende da equipe está marcada em **três lugares**:

1. **Na página:** um aviso discreto **"Informação a confirmar"** (elemento `<p class="pendente">`).
2. **No HTML:** um comentário `<!-- TODO: ... -->` logo acima do trecho. Procure por `TODO` no `index.html`.
3. **Neste README:** na lista abaixo.

Quando a equipe confirmar uma informação:

1. Edite o texto no `index.html`.
2. Apague o `<p class="pendente">...</p>` e o comentário `<!-- TODO -->` correspondentes.
3. Risque ou remova o item da lista abaixo.

### Lista de pendências

| # | Pendência | Onde está no `index.html` |
|---|---|---|
| 1 | **Lista completa de funcionalidades.** Hoje aparecem os 8 módulos do README do repositório. O módulo **Recepção** (registro de entrada e saída de visitantes) está no menu do sistema (`web/html/menu.php`), foi criado em julho de 2026 e teve várias melhorias em novembro de 2026 (histórico de visitas, relatório em PDF, busca por nome). Ele **não foi divulgado**: confirmar se pode. | Seção `#software` |
| 2 | **Licença oficial do software.** Indicam **GNU GPL v3**: o artigo do Latinoware 2024, o arquivo `gpl-3.0.pt-br.pdf` na raiz do repositório, o instalador e a demonstração. Indicam **CC BY 4.0**: o README e o LICENSE do repositório. A página não cita nenhuma licença. Ver "Recomendações para a equipe". | Seção `#software-livre` e pergunta "Qual é a licença do WeGIA?" |
| 3 | **Instituições que usam o WeGIA** e autorização de cada uma para divulgar. O artigo do Latinoware 2024 cita três: Lar Abrigo Amor a Jesus (LAJE), de Nova Friburgo/RJ, desde 2018; Lar dos Velhinhos de Viçosa/MG, desde 2020; e Confraria dos Miados e Latidos – Regional Nova Friburgo, desde 2022. **Não foram publicadas no site**: pedir autorização a cada uma e conferir se ainda usam o sistema. A instituição do modelo de convênio não deve aparecer sem autorização. | Seção `#instituicoes` |
| 4 | **Vídeo de apresentação:** `M_DEXS-fZ3w` é "Apresentação do WeGIA no Latinoware 2024", do canal do Prof. Nilson Mori (título já usado na página). Confirmar se é o vídeo que a equipe quer no site. | Seção `#video` |
| 5 | **Endereço da demonstração** (`https://demo.wegia.org/`), que está no ar. A própria tela de login da demonstração já mostra o usuário e a senha padrão, por isso o site não os repete. Confirmar o endereço com a equipe. | Seção `#demonstracao` |
| 6 | **Etapas, ordem e documentos da adesão**, e se há outro instrumento específico para o uso do WeGIA, além do convênio de estágio. Os passos da página são uma proposta montada com as informações conhecidas. | Seções `#adesao` e `#parceria` |
| 7 | **Código do Linode:** condições do código da equipe e como a instituição o recebe. A página já mostra, como referência, a oferta pública consultada em 30/11/2026 (https://www.linode.com/lp/free-credit-100-5000/): US$ 100 de crédito por 60 dias, só para contas novas, com meio de pagamento obrigatório (cartão, PayPal e outros) e cobrança normal do que passar do crédito. Confirmar se o código da equipe segue essas regras. **Nunca publique o código** na página, no HTML, em comentários ou no repositório. | Seção `#experimentacao` |
| 8 | **Limites e condições do suporte.** O artigo do Latinoware 2024 diz que o Cefet/RJ, pelo projeto de extensão, "oferece o serviço de manutenção dos servidores, atualizações de segurança e suporte". O site **não** promete isso: confirmar se ainda vale. Ver "Recomendações para a equipe". | Seção `#suporte` |
| 9 | **Canais oficiais de contato.** Hoje aparecem o WhatsApp do botão "Fale conosco" do site atual e o contato citado no README do repositório. Nenhum canal oficial novo foi encontrado na pesquisa. O DDD 22 do WhatsApp é da região de Nova Friburgo, onde fica o campus (Cefet/RJ UnED Nova Friburgo, segundo a demonstração), mas isso não confirma o canal. | Seção `#contato` |
| 10 | **Endereço definitivo do site:** trocar `og:url` e `og:image` por endereços absolutos. | `<head>` |

### Recomendações para a equipe

Resultado da pesquisa feita em 30/11/2026 no repositório, na demonstração, no artigo do Latinoware 2024 e na web.

- **Licença:** a maioria das fontes indica **GNU GPL v3**, e ela é a licença usual para software livre de código, enquanto CC BY 4.0 é pensada para textos, imagens e outros conteúdos. Sugestão: a equipe decidir e deixar README, LICENSE, instalador e demonstração iguais. Depois, citar a licença na seção `#software-livre` e na pergunta frequente.
- **Suporte:** se a equipe ainda faz manutenção dos servidores e atualizações de segurança, como diz o artigo, vale incluir isso na seção `#suporte`, com os limites.
- **Custo da hospedagem:** o artigo cita cerca de US$ 7 por mês, com backup diário (valor de 2024), num servidor virtual (VPS) com Debian 12, Apache 2.4, PHP 8.2, MariaDB e Git. Se a equipe quiser, a seção `#hospedagem` pode mostrar isso como exemplo, com a data.
- **Modelo de estágio:** o artigo descreve estágio voluntário e estágio remunerado bancado por algumas instituições. O site segue o que a equipe confirmou para hoje (estágio obrigatório, sem bolsa). Se os dois modelos convivem, isso precisa ser esclarecido antes de mudar o texto.
## Como publicar no GitHub Pages

1. Crie um repositório no GitHub e envie os arquivos desta pasta para a raiz do repositório:
   ```
   git init
   git add .
   git commit -m "Site institucional do WeGIA"
   git branch -M main
   git remote add origin https://github.com/<usuario-ou-organizacao>/<repositorio>.git
   git push -u origin main
   ```
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment → Source**, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`. Salve.
4. Em alguns minutos o site fica disponível em `https://<usuario-ou-organizacao>.github.io/<repositorio>/`.
5. (Opcional) Para usar um domínio próprio, como `www.wegia.org`, configure em **Settings → Pages → Custom domain** e ajuste o DNS.
6. Depois, atualize `og:url` e `og:image` no `<head>` com o endereço final (pendência 10).

Como todos os caminhos são relativos (`css/style.css`, `assets/img/...`), o site funciona tanto na raiz de um domínio quanto em subpasta.

## Testes e validação

| Teste | Resultado |
|---|---|
| HTML no [Nu HTML Checker (W3C)](https://validator.w3.org/nu/) | **0 erros, 0 avisos** |
| `css/style.css` no [W3C CSS Validator](https://jigsaw.w3.org/css-validator/) (CSS3 + SVG) | **Sem erros** |
| JavaScript na página | Nenhum `<script>` |
| Ordem das 15 seções e hierarquia de títulos (h1 › h2 › h3) | Conferidas no código |
| **Visual em 320px, 768px e 1280px** | **Ainda não foi feito.** A extensão do navegador não estava conectada durante a criação. Teste no DevTools do navegador (F12 → Ctrl+Shift+M) nas três larguras, conferindo se: não há rolagem horizontal; o menu do celular abre e fecha; as tabelas viram blocos no celular; os cartões ficam lado a lado no tablet e no computador. |

## Checklist: onde cada seção e regra foi atendida

Linhas aproximadas do `index.html` / `css/style.css` na entrega.

### Seções (na ordem pedida)

| # | Seção | Onde |
|---|---|---|
| 1 | Apresentação do WeGIA | `#inicio` (l. 93): topo com foto + resumo |
| 2 | Por que o WeGIA existe | `#por-que` (l. 141): benefícios + Moderno/Ativo/Seguro |
| 3 | Vídeo de apresentação | `#video` (l. 178): iframe `youtube-nocookie.com`, `title`, `loading="lazy"`, moldura 16:9, links alternativos (vídeo e playlist) |
| 4 | WeGIA Software | `#software` (l. 202): 8 módulos com ícones + tela do sistema |
| 5 | WeGIA Projeto | `#projeto` (l. 273): objetivos, atuação, artigo |
| 6 | Demonstração | `#demonstracao` (l. 307): botão para `demo.wegia.org` |
| 7 | Instituições participantes | `#instituicoes` (l. 323): só aviso de pendência |
| 8 | Software livre | `#software-livre` (l. 333) |
| 9 | Parceria com o Cefet | `#parceria` (l. 357): benefício, convênio, tabelas "Quem faz o quê" |
| 10 | Hospedagem | `#hospedagem` (l. 467) |
| 11 | Período de experimentação | `#experimentacao` (l. 489) |
| 12 | Suporte | `#suporte` (l. 516) + chamada "Fale conosco" |
| 13 | Processo de adesão | `#adesao` (l. 536): `<ol class="etapas">` com 6 passos numerados |
| 14 | Perguntas frequentes | `#perguntas` (l. 576): 10 `<details>`/`<summary>` |
| 15 | Contato (no final) | `#contato` (l. 634) |

### Regras de conteúdo

| Regra | Onde |
|---|---|
| Resumo logo no início diferenciando WeGIA Software e WeGIA Projeto, com títulos e visual distintos | `.resumo-duplo` (l. 116): cartão azul "O sistema" × cartão vermelho "A iniciativa"; as seções `#software` (faixa azul) e `#projeto` (faixa vermelha) repetem as cores |
| Equipe oferece suporte, mas não é responsável pela hospedagem definitiva | `#hospedagem` (l. 478), `#suporte`, tabela de uso em `#parceria`, FAQ |
| 60 dias como experimentação, sem sugerir gratuidade permanente | `#experimentacao` (l. 494): "não é hospedagem gratuita permanente"; FAQ |
| Código do Linode nunca publicado | Não aparece em nenhum arquivo; a página orienta a falar com a equipe |
| Linode como serviço de terceiros, com itens a verificar | `#experimentacao`: caixa "Atenção" |
| Benefício principal: estagiários sem custo; custo = seguro contra acidentes pessoais | `.caixa-beneficio` em `#parceria` (l. 373) |
| Nome "seguro contra acidentes pessoais" (nunca "seguro de vida") | Todo o texto |
| Sem promessa de quantidade de estagiários, prazo ou disponibilidade imediata | `.caixa-beneficio` (texto pequeno) e FAQ "Quantos estagiários..." |
| Convênio: objeto, Lei 11.788/2008, TCE em 3 vias, duração do TCE, jornada, sem vínculo empregatício, 5 anos, aviso de 30 dias, cadastro | `#parceria`, "Como funciona o convênio"; cadastro em `#adesao` (passo 6) e FAQ |
| Estágio obrigatório: sem bolsa; regras do não obrigatório não aparecem | `#parceria` e FAQ "Preciso pagar os estagiários?" |
| Responsabilidades da instituição e do Cefet/RJ lado a lado | Tabelas `.tabela-empilhada` (l. 395 e 434) |
| Trabalho dos estagiários no WeGIA, hospedagem e suporte **não** apresentados como cláusulas do convênio | Segunda tabela separada: "No uso do WeGIA, segundo a equipe do projeto (estes pontos não fazem parte do convênio)" |
| Nada inventado (funcionalidades, instituições, prazos, documentos, depoimentos, contatos) | Textos tirados do README, do `menu.php`, do site atual e do resumo do convênio; pendências marcadas |
| Licença não citada | `#software-livre` só explica o conceito; pendência 2 |
| Proteção de dados | Nenhum dado pessoal, CNPJ, assinatura ou código de documento de parceiro. Nenhum documento de parceiro na pasta. A captura do boleto do site atual **não** foi usada, porque contém CNPJ de terceiros. |
| Termos técnicos explicados em uma frase | "software livre", "código", "hospedagem"/"servidor", "extensão", "convênio", "almoxarifado" |

### Regras técnicas e de qualidade

| Regra | Onde |
|---|---|
| Só HTML5 + CSS3, sem JavaScript próprio ou de bibliotecas | Nenhum `<script>`; só o CSS do Pico |
| Um único framework CSS, por CDN, com versão fixa e `integrity` | `<head>`: Pico 2.0.6 (+ ícones MDI 7.4.47) |
| Personalização só em `css/style.css` | Arquivos do framework intactos |
| Mobile first: base a partir de 320px, ampliações só com `min-width` | `css/style.css`: `@media (min-width: 48rem)` (l. 1301) e `(min-width: 64rem)` (l. 1454). A única outra media query é `prefers-reduced-motion` (desliga animações). Tamanhos fluidos com `clamp()`. |
| Flexbox e Grid, unidades relativas, sem rolagem horizontal | `.resumo-duplo`, `.grade-modulos`, `.destaques`, `.software-tela` (Grid); `.topo-barra`, `.heroi-botoes`, `.chamada`, `.lista-contato` (Flex); `rem`/`%`; `overflow-wrap` em links longos |
| Menu com âncoras sem JavaScript | `<details class="menu-movel">` (l. 50) no celular/tablet; `<nav class="menu-largo">` (l. 74) a partir de 64rem |
| Áreas de toque ≥ 44×44px | `--toque-min: 2.75rem` (l. 63) aplicado a links do menu, `summary`, botões e links do rodapé |
| Tabelas viram blocos empilhados no celular | `.tabela-empilhada` com `data-rotulo` + `td::before` (l. 1034); volta a ser tabela a partir de 48rem |
| `<details>`/`<summary>` no lugar de componentes com JS | Menu e FAQ |
| `lang="pt-BR"`, viewport, `<title>`, meta description, Open Graph | `<head>` (l. 2–19) |
| Link para pular ao conteúdo | `.pular-link` (l. 40) → `<main id="conteudo">` |
| Foco visível | `:focus-visible` com contorno de 3px (CSS l. 177); contorno branco sobre fundos escuros (l. 507) |
| Contraste AA | Texto azul `#2b74b5` (4,9:1), vermelho `#b81a1f` (6,5:1), texto `#2a2f36`; o azul claro do logo (`#4c96d7`) só aparece em ícones; título do topo sobre foto com camada escura de 60% |
| Texto alternativo | Logo decorativo ao lado do nome (`alt=""`); tela do sistema com `alt` descritivo; ícones com `aria-hidden` |
| Hierarquia de títulos | Um `h1`; `h2` por seção; `h3` dentro das seções |
| Variáveis CSS para cores, espaçamento e tipografia | `:root` no início do `css/style.css` |

## Fontes consultadas (30/11/2026)

- Repositório [LabRedesCefetRJ/WeGIA](https://github.com/LabRedesCefetRJ/WeGIA), commit `360b7f7`: `README.md`, `LICENSE`, `web/html/menu.php`, `web/instalador/install.sh`.
- Site atual: https://www.wegia.org/
- Demonstração: https://demo.wegia.org/
- Artigo: https://doi.org/10.5753/latinoware.2024.245668
- Resumo do modelo de convênio fornecido pela equipe (o documento em si não foi copiado para o projeto).
- Oferta pública de crédito do Linode (Akamai Cloud): https://www.linode.com/lp/free-credit-100-5000/
- Foto do topo e licença do Pixabay: https://pixabay.com/photos/job-5382501/ e https://pixabay.com/service/license-summary/
- Título do vídeo: oEmbed do YouTube para `M_DEXS-fZ3w`.
