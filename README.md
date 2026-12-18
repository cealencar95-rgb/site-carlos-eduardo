# Site Carlos Eduardo

Site pessoal (HTML + CSS puro, sem build).

- `index.html`: conteúdo do site
- `style.css`: estilos
- `assets/`: foto e ícones (antes ficavam hospedados no Blogger)

## Editar os feedbacks

Os prints originais do WhatsApp ficam em `assets/feedbacks/` (sem edição). Na seção `id="feedbacks"` do `index.html`, cada print é um `<a class="ce-fb-print">`.
A lista aparece **duas vezes** (o segundo bloco, com `aria-hidden="true"`, faz o carrossel girar sem emenda):
ao adicionar ou remover um print, mude nos dois blocos (no segundo, deixe o `alt` vazio).

## Hospedagem: Cloudflare Pages

O código fica no GitHub; o Cloudflare Pages publica sozinho a cada `git push` na branch `main`.

| Campo | Valor |
|---|---|
| Framework preset | Nenhum |
| Build command | (vazio) |
| Build output directory | `/` |

Domínio: carloseduardoads.com.br. Em Custom domains, adicionar `carloseduardoads.com.br` e `www.carloseduardoads.com.br`. O domínio precisa estar no Cloudflare
(plano Free, trocar os DNS no registro.br pelos que o Cloudflare mostrar). Depois, remover o domínio
personalizado do Blogger para ele parar de responder.
