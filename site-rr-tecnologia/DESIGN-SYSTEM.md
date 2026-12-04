# RR Tecnologia: identidade lapidada para web

Base de marca e design system do site de criação de sites e lapidação de identidade visual.
A implementação de referência é `index.html` nesta pasta: HTML, CSS e JS puros, num arquivo só, sem build.

## 1. Diagnóstico da logo

### O que já funciona e fica como está

| Elemento | Por que é forte |
|---|---|
| Monograma RR geométrico | O segundo R nasce do bojo do primeiro: os dois bojos têm o mesmo raio, e um vão curvo, concêntrico ao primeiro bojo, separa as letras. Lê bem de 20px a fachada. |
| Perna do segundo R em ciano | É a única cor da marca e sugere movimento, por isso serve de assinatura. Ela começa na base do bojo e acompanha o vão curvo. |
| Contraste navy × off-white | 15,35:1. Passa com folga em qualquer tamanho. |
| Terminais retos | Dão um tom técnico, que combina com engenharia e código. |

### O que precisava de lapidação

| Problema | Risco | Lapidação adotada |
|---|---|---|
| Ciano `#00B8D9` sobre branco dá 2,37:1 | Link ou texto ciano em seção clara fica ilegível e reprova na WCAG | Criado o ciano profundo `#007A94` (4,99:1 no branco) só para texto e ícones em fundo claro |
| Texto branco sobre botão ciano dá 2,37:1 | O CTA "padrão" de mercado (texto branco) fica ilegível | Botão primário com fundo ciano e texto navy (6,97:1) |
| Dois navies no repositório: `#0A1F3A` (tailwind) e `#0B1F3A` (ícone) | Faixas de cor que não batem lado a lado | Navy oficial único: `#0B1F3A` |
| Sem assinatura com nome | O monograma sozinho não diz o que a empresa faz | Assinatura horizontal: monograma + "RR Tecnologia" + descritor "Sites e identidade visual" |
| "Tecnologia" é genérico para um estúdio de sites | Pode ser confundido com suporte de TI | O descritor fica fixo na assinatura do site e das redes |
| Sem elemento gráfico de apoio | Páginas tendem a ficar vazias ou poluídas com enfeites aleatórios | O ângulo de 61° da perna vira o sistema: marcadores, padrão de fundo e o corte entre rascunho e versão pronta no topo |

> Logo redesenhada em dezembro de 2026 a partir do arquivo do cliente e vetorizada com medidas exatas: bojos de raio 338,2 (contraforma 150,7), vão de raio 383,5, haste de 187 e altura de 1040,2 unidades. As pernas avançam 0,547 por unidade de altura, ou seja, **61,3° em relação à horizontal**. O corte do topo e a imagem de compartilhamento usam esse ângulo.

## 2. Regras de uso da logo

- **Área de proteção:** 1 haste (187 unidades da logo, cerca de 18% da altura) livre em volta.
- **Tamanho mínimo:** monograma 20px de altura na tela (8 mm impresso). Assinatura com nome: 120px de largura.
- **Versões:**
  - *Negativa (principal):* off-white `#F3F7FC` sobre navy `#0B1F3A`, perna em ciano.
  - *Positiva:* navy sobre branco ou `#F3F7FC`, perna em ciano.
  - *Monocromática:* tudo off-white ou tudo navy. A perna perde o ciano só quando a impressão tem uma cor.
  - *Favicon / avatar:* quadrado navy com cantos de raio 20% e o monograma centralizado.
- **Arquivos prontos:** pasta `marca/` com monograma, horizontal e vertical nas quatro cores (SVG com o nome em contorno e PNG), favicon, ícones de app, avatar do Instagram e imagem de compartilhamento. O `marca/LEIAME.md` explica cada arquivo.
- **Nunca:** aplicar ciano na primeira perna; usar degradê, sombra, contorno ou brilho; girar ou distorcer; pôr a logo sobre foto sem uma faixa sólida; usar o ciano como fundo da logo.

## 3. Tokens

### Cores

| Token | Valor | Uso |
|---|---|---|
| `--n95` | `#071628` | Fundo mais profundo: rodapé, faixa de contato, campos |
| `--n9` | `#0B1F3A` | **Navy oficial.** Superfície principal escura, texto em fundo claro |
| `--n8` | `#11294A` | Superfície elevada no escuro (cards, molduras) |
| `--n7` | `#1B3A62` | Bordas de campos e divisores no escuro |
| `--paper` | `#F3F7FC` | Texto no escuro; fundo das seções claras |
| `--white` | `#FFFFFF` | Seções claras de contraste máximo, cards claros |
| `--cy` | `#00B8D9` | **Acento.** CTA, foco, estado ativo, perna da logo. Só sobre navy |
| `--cyd` | `#007A94` | Ciano para texto e ícones sobre fundo claro |
| `--cyt` | `#DDF5FA` | Fundo de ilustrações e realces claros |
| `--mut-d` | `#A9B8CC` | Texto secundário no escuro (8,19:1) |
| `--mut-l` | `#4A5B73` | Texto secundário no claro (6,92:1) |
| `--graph` | `#8DA0BC` | Só nas linhas e anotações do rascunho do topo (6,83:1 sobre `--n95`) |
| `--line-d` | `rgba(243,247,252,.12)` | Divisores no escuro |
| `--line-l` | `#DCE4EE` | Divisores no claro |

**Regra do ciano:** no máximo um elemento ciano dominante por bloco, e só para marcar ação ou estado.

**Contrastes verificados (WCAG 2.x)**

| Combinação | Razão | Resultado |
|---|---|---|
| `#F3F7FC` sobre `#0B1F3A` | 15,35 | AAA |
| `#00B8D9` sobre `#0B1F3A` | 6,97 | AA (AAA em texto grande) |
| `#0B1F3A` sobre `#00B8D9` (botão) | 6,97 | AA |
| `#A9B8CC` sobre `#0B1F3A` | 8,19 | AAA |
| `#007A94` sobre `#FFFFFF` | 4,99 | AA |
| `#4A5B73` sobre `#F3F7FC` | 6,43 | AA |
| `#00B8D9` sobre `#FFFFFF` | 2,37 | **Reprovado: não usar para texto** |

### Tipografia

| Papel | Fonte | Peso | Tamanho | Altura de linha |
|---|---|---|---|---|
| Display (H1) | Sora | 700 | `clamp(36px, 5.4vw, 64px)` | 1.08, tracking −0.02em |
| Título de seção (H2) | Sora | 700 | `clamp(28px, 3.6vw, 44px)` | 1.08 |
| Título de card (H3) | Sora | 600 | 21px | 1.25 |
| Texto de abertura | Inter | 400 | 18px | 1.6, até 62 caracteres |
| Texto | Inter | 400 | 16px | 1.6 |
| Rótulo / legenda | Inter | 500 a 600 | 14px (mínimo 13px) | 1.3 |

A Sora foi escolhida porque é geométrica, tem terminais retos e bojos circulares, a mesma lógica do monograma. A Inter cuida da leitura longa.

### Espaçamento, forma, profundidade e movimento

- **Espaçamento:** base 4px → 4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 112. Faixas: `clamp(56px, 7vw, 112px)` vertical, `max(5vw, 16px)` lateral. Conteúdo até 1240px.
- **Raio:** `--r-s: 6px` para botões, campos e chips. `--r-l: 14px` para cards e molduras, como o bojo do R. Nunca formato pílula: a marca é de cantos retos.
- **Sombra:** no escuro a profundidade vem da superfície mais clara (`n9 → n8`), não de sombra. No claro: `0 1px 2px rgba(11,31,58,.06), 0 16px 40px -18px rgba(11,31,58,.28)`.
- **Padrão geométrico:** linhas finas a 120° (paralelas à perna), ciano a 6% ou 7% de opacidade, sempre com máscara de degradê. Usado só na faixa de contato. O rascunho do topo usa outra textura: grade de 32px em grafite a 7%.
- **Marcador:** paralelogramo 9×12px inclinado na direção da perna (a perna em miniatura). Substitui bolinhas e ícones de check.
- **Movimento:** 160ms (hover/estado) e 280ms (abrir/fechar), `cubic-bezier(.2,.7,.2,1)`. Um único movimento de destaque: ao carregar, a perna varre o topo do rascunho até a versão pronta (1,7 s). Tudo é desligado com `prefers-reduced-motion`.

## 4. Componentes

| Componente | Variantes | Estados | Observação de acessibilidade |
|---|---|---|---|
| Botão | Primário (ciano + navy), secundário (contorno) | hover, active (desce 1px), focus (anel ciano 2px) | Altura mínima 48px (42px no cabeçalho) |
| Campo de texto | Padrão | hover, focus (borda ciano), inválido (`aria-invalid`, borda vermelha + mensagem) | 16px para o iOS não dar zoom; rótulo sempre visível |
| Chip de escolha | Rádio estilizado | selecionado (borda ciano + fundo 12%), focus | 44px de altura, `fieldset` + `legend` |
| Card de serviço | Claro, escuro | Sem estados | Título H3, lista com marcador da perna |
| Card de projeto | Única | hover (sobe 3px, borda ciano), focus | Print 16:11 numa moldura de navegador com o domínio; o card inteiro é link com `aria-label`; imagem com `alt` descritivo; nome em H3 |
| Tabela técnica | Única | Sem estados | Vira lista empilhada abaixo de 600px, com rótulos via `data-l` |
| FAQ | `details` / `summary` | aberto/fechado | Nativo, funciona sem JS |
| Link de WhatsApp | Botão primário, secundário, link de texto, botão flutuante | os do botão | Cada link tem `data-wa` (mensagem) e `data-ref` (etiqueta de origem). O script monta `wa.me/<número>?text=` e acrescenta `[ref: etiqueta]` no fim, para saber qual botão gerou a conversa. Sem JS, o link abre o WhatsApp sem texto |
| Botão flutuante de WhatsApp | Só abaixo de 700px | escondido no topo e no contato | Quadrado de 56px no canto inferior direito, com `aria-label`. Some (opacidade + `visibility`) quando o topo ou o contato estão na tela, onde já há botões à vista |
| Card de preço | Claro, escuro (destaque) | Sem estados | Preço em Sora 700 com "a partir de" acima; lista com marcador da perna; botão no rodapé do card |
| Formulário em etapas | 3 etapas | etapa atual, inválido | "Etapa X de 3" com `aria-live`, barra de progresso decorativa, foco vai para o primeiro campo da etapa. Sem JS, as três etapas aparecem juntas |
| Topo com corte (rascunho / pronto) | Única | arrastando a perna, focus no controle | A camada pronta é o conteúdo real; o rascunho é cópia decorativa com `aria-hidden` e `inert`. O controle "Rascunho / Pronto" é um `input range` real, então teclado e leitor de tela funcionam |

## 5. Arquitetura da página

| # | Seção | Objetivo | Conteúdo |
|---|---|---|---|
| Barra | Raio-X (navy profundo) | Isca para quem ainda não quer orçamento | "Raio-X grátis em até 72 horas" com link direto para o WhatsApp. Rola com a página |
| Fixo | Cabeçalho | Navegar e converter de qualquer ponto | Assinatura, 5 âncoras (Serviços, Projetos, Investimento, Processo, Dúvidas), CTA "Pedir orçamento" que abre o WhatsApp |
| 1 | Topo (navy) | Dizer o que faz em 5 s e mostrar o serviço acontecendo | Título grande "Sites e marcas, do rascunho ao ar.", apoio e 2 CTAs. A perna ciano atravessa o topo a 61°: à esquerda a versão pronta, à direita o rascunho (contornos, linhas de base, caixas tracejadas e anotações de medida) |
| Faixa | Garantias (navy profundo) | Reduzir risco | 3 garantias em faixa logo abaixo do topo |
| 1b | Como contratar (branco) | Mostrar que começar é simples | 3 passos (conversa, proposta fechada, contrato) e CTA "Começar pelo WhatsApp" |
| 2 | Serviços (claro) | Mostrar as duas frentes | Card "Sites e landing pages" + card "Lapidação de identidade", com entregáveis e prazo típico |
| 3 | Processo (branco) | Reduzir a insegurança | 4 etapas com duração e "você recebe" |
| 4 | Projetos (navy) | Prova visual | 3 cases: Borges Veículos (site), Morena Flor (site + marca) e o próprio site da RR (site + marca, o card volta ao topo da página). Cada um com print, o que a RR fez, segmento, cidade e link |
| 4b | Investimento (claro) | Responder "quanto custa" antes da conversa | Página Essencial a partir de R$ 499, Site + Marca por proposta, Cuidado Mensal a partir de R$ 250/mês; formas de pagamento e garantias |
| 4c | Raio-X (navy) | Captar quem ainda não decidiu | 5 sinais de que o site ficou para trás e CTA do raio-X grátis em até 72 horas |
| 5 | Padrão técnico (claro) | Diferenciais verificáveis | Tabela critério / padrão / como conferir |
| 6 | Dúvidas (branco) | Tirar objeções | 7 perguntas em `details`, com preço e raio-X |
| 7 | Contato (navy profundo) | Converter | Canais diretos + formulário em 3 etapas (quem é você, o que precisa, prazo e detalhes) que monta a mensagem de WhatsApp com `[ref: formulario]` |
| Fixo | Rodapé | Fechar | Assinatura, links, Instagram, CNPJ |

Ritmo de cor: **navy → branco → claro → branco → navy → claro → navy → claro → branco → navy**. O escuro predomina nas pontas (primeira e última impressão) e as seções claras carregam a leitura densa.

## 6. Placeholders para trocar

No HTML, todo dado provisório visível tem `class="ph"` (sublinhado pontilhado). Procure por `ph`:

- E-mail: retirado da página a pedido do cliente (canais: WhatsApp e Instagram).
- Cases: os prints ficam em `img/case-*.webp` (960×660, 16:11, capturados da página inicial em dezembro de 2026). Para um case novo, capture a tela em 1440×990 e reduza para 960×660.
- Período de ajustes: 15 dias depois que o site vai ao ar (confirmado).
- Prazos típicos (sites: 2 a 4 semanas; marca: 1 a 3 semanas) e "Meta de nota 90+" no PageSpeed: confirmados.
- Preços definidos: Página Essencial a partir de R$ 499; Cuidado Mensal a partir de R$ 250/mês; pagamento em até 10x no cartão com juros, ou entrada e restante na entrega.
- Cuidado Mensal (confirmado): hospedagem e SSL, backup e atualizações de segurança, 2 alterações de conteúdo por mês. Sem relatório mensal.
- Site + Marca fica como "Proposta fechada", sem valor na página (decisão do cliente).
- Avaliações do Google e "quem faz" ainda não existem; não entram no site até haver dados reais.
- Cidade: Joinville, SC (confirmado). CNPJ 56.898.536/0001-20 (confirmado).
- Terceiro case: o próprio site da RR, ainda sem domínio. A barra do card mostra "RR Tecnologia" e o link volta ao topo. Quando houver domínio, troque a barra e o link, e use URL absoluta no `og:image`.

Ao trocar, remova a classe `ph`.
