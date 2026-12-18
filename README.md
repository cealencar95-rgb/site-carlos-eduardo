# Site Carlos Eduardo

Site pessoal (HTML + CSS puro, sem build).

- `index.html`: conteúdo do site
- `style.css`: estilos
- `assets/`: foto e ícones (antes ficavam hospedados no Blogger)

## Editar os feedbacks

Na seção `id="feedbacks"` do `index.html`, cada depoimento é um `<figure class="ce-fb-card">`.
A lista aparece **duas vezes** (o segundo bloco, com `aria-hidden="true"`, faz o carrossel girar sem emenda):
ao adicionar ou remover um card, mude nos dois blocos.

## Hospedagem: Cloudflare Pages

O código fica no GitHub; o Cloudflare Pages publica sozinho a cada `git push` na branch `main`.

| Campo | Valor |
|---|---|
| Framework preset | Nenhum |
| Build command | (vazio) |
| Build output directory | `/` |

Domínio: em Custom domains, adicionar o domínio raiz e o `www`. O domínio precisa estar no Cloudflare
(plano Free, trocar os DNS no registro.br pelos que o Cloudflare mostrar). Depois, remover o domínio
personalizado do Blogger para ele parar de responder.
