# Kit de marca da RR Tecnologia

Arquivos prontos para usar no site, nas redes e em documentos. As regras de uso (área de proteção, tamanho mínimo, o que não fazer) estão na seção 2 do `DESIGN-SYSTEM.md`.

## Logos em SVG (vetor, para qualquer tamanho)

O nome "RR Tecnologia" está convertido em contorno, então o arquivo abre igual em qualquer computador, sem precisar da fonte Sora instalada.

| Arquivo | Uso |
|---|---|
| `rr-monograma-*.svg` | Só o RR. Avatar, carimbo, espaços pequenos |
| `rr-horizontal-*.svg` | RR + nome lado a lado. Cabeçalho de site, assinatura de e-mail, documentos |
| `rr-vertical-*.svg` | RR + nome empilhados. Capas, fachada, cartão de visita |

Cada logo tem quatro cores:

| Sufixo | Cores | Fundo indicado |
|---|---|---|
| `negativo` | off-white `#F3F7FC` com a perna em ciano `#00B8D9` | navy `#0B1F3A` (versão principal) |
| `positivo` | navy `#0B1F3A` com a perna em ciano | branco ou `#F3F7FC` |
| `branco` | tudo off-white | fundos escuros em impressão de uma cor |
| `navy` | tudo navy | fundos claros em impressão de uma cor |

## Logos em PNG (pasta `png/`)

As mesmas 12 versões, com fundo transparente. O monograma e o vertical têm 1200px de largura; o horizontal, 2400px. Use quando o programa não aceita SVG (Canva, Word, redes sociais).

## Ícones

| Arquivo | Uso |
|---|---|
| `favicon.svg` e `favicon.ico` | Ícone da aba do navegador (o `.ico` tem 16, 32 e 48px) |
| `apple-touch-icon.png` | Atalho na tela inicial do iPhone (180px, sem cantos: o iOS arredonda) |
| `icone-192.png`, `icone-512.png` | Atalho no Android e manifesto do site |
| `icone-maskable-512.png` | Ícone adaptável do Android (sem cantos, o sistema recorta) |
| `icone-quadrado.svg` | Base dos ícones sem cantos |
| `avatar-instagram-1080.png` | Foto de perfil do Instagram e do WhatsApp Business (o recorte redondo não corta o RR) |
| `site.webmanifest` | Nome e ícones do site para o celular |

## Imagem de compartilhamento

`imagem-compartilhar.png` (1200×630) aparece quando alguém manda o link do site no WhatsApp, Instagram, Facebook ou LinkedIn. Quando o site tiver domínio, troque no `index.html` o `og:image` por um endereço completo, por exemplo `https://seudominio.com.br/marca/imagem-compartilhar.png`. Sem isso, o WhatsApp não mostra a imagem.
