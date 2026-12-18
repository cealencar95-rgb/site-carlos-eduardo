# Site Carlos Eduardo (carloseduardoads.com.br)

Site migrado do Blogger para GitHub + Cloudflare Pages. HTML estático, sem build.

- `index.html`: página principal (estilo e script embutidos, como era no Blogger). Listas editáveis
  (resultados, portfólio, FAQ, serviços) ficam no script no fim do arquivo, em "EDITE AQUI".
- `p/` e `2026/09/`: páginas e artigos que existiam no Blogger, nos **mesmos endereços**
  (`/p/servicos`, `/p/sobre` e `/p/politica-de-privacidade`; os endereços antigos com `.html` redirecionam sozinhos; são citadas no cadastro da Google Ads API: não apagar).
- `assets/`: foto, ícones, `pagina.css` (estilo das páginas internas) e `feedbacks/` (prints do WhatsApp, originais, sem edição).
- `_redirects`: endereços antigos do Blogger → página principal. `_headers`: cache e `noindex` no link `.pages.dev`.
- GTM: `GTM-KFT75R3C` (no `<head>` de todas as páginas).

## Depoimentos (prints)

Seção `id="ce-depoimentos"` do `index.html`. Cada print é um `<a class="fb-print">`. A lista aparece **duas vezes**
(o segundo bloco, com `aria-hidden="true"`, faz o carrossel girar sem emenda): ao adicionar ou remover um print,
mude nos dois blocos (no segundo, deixe o `alt` vazio). Salve o print novo em `assets/feedbacks/`.

## Publicar

`git push` na branch `main` → o Cloudflare Pages publica sozinho.

| Campo | Valor |
|---|---|
| Framework preset | Nenhum |
| Build command | (vazio) |
| Build output directory | `/` |

Domínio: `www.carloseduardoads.com.br` (principal, é o canonical) e `carloseduardoads.com.br`, em Custom domains do projeto.
DNS no Cloudflare (servidores `danica` e `ray`.ns.cloudflare.com, configurados no registro.br).
