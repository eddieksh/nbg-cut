# Site NBG Cut — GitHub Pages

Site estático (HTML/CSS/JS, sem backend) da NBG Cut, versão 1.27.3.

URL final: **https://nbgcut.pages.dev/ (cópia em https://eddieksh.github.io/nbg-cut/)**

## Arquivos

- `index.html` — página inicial: o que o app faz, Como funciona, download do launcher com SHA-256 nas notas da release, planos e preços, FAQ
- `styles.css` — visual responsivo
- `script.js` — botões de compra (avisa se o link ainda não foi configurado)
- `config.js` — **links de pagamento do Mercado Pago (ativos)**
- `.nojekyll` — necessário para o GitHub Pages servir os arquivos como estão

## Planos no site (iguais aos do app 1.27.3)

| Plano | Preço |
|---|---|
| Grátis | R$ 0 — 3 vídeos/semana, 1 plataforma, 1 título com IA/dia |
| Pro Mensal | R$ 29,90/mês |
| Pro Anual | R$ 249/ano (R$ 20,75/mês) |
| Vitalício | R$ 497 — primeiros 100, depois R$ 697 |

Download: https://github.com/eddieksh/nbg-cut/releases/latest
SHA-256: nas notas da release (https://github.com/eddieksh/nbg-cut/releases/latest)

## Pagamento

Os botões de compra apontam para `config.js` → `window.NBG_CUT_PAGAMENTO`.
Os três links já estão ativos (gerados pelo servidor de licenças,
`POST /admin/criar-cobranca`, depois da ativação das credenciais de produção
no Mercado Pago). Se um link ficar em `null`, o botão mostra um aviso e não
leva a lugar nenhum.

## Publicação no GitHub Pages (repositório público eddieksh/nbg-cut)

O repositório público `eddieksh/nbg-cut` hoje só guarda as releases (o código-fonte
fica no privado `eddieksh/nbg-cut-fonte`). O site vai para a branch **`gh-pages`**
desse repositório público, que é a forma que não mexe no workflow de release.

### Passo exato

1. Crie a branch `gh-pages` no repositório `eddieksh/nbg-cut` com estes arquivos
   na raiz: `index.html`, `styles.css`, `script.js`, `config.js`, `.nojekyll`.
   (Pode ser via upload na interface web do GitHub, ou via `git push`.)
2. No repositório, vá em **Settings → Pages**.
3. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
4. Em **Branch**, escolha **`gh-pages`** e pasta **`/ (root)`**. Salve.
5. Aguarde 1–2 minutos. O site fica em **https://nbgcut.pages.dev/ (cópia em https://eddieksh.github.io/nbg-cut/)**

### Depois de publicar

- Para trocar um preço ou um link de pagamento, edite `index.html` / `config.js`
  na branch `gh-pages` e o Pages republica sozinho.
- Para usar essa URL no formulário de produção do Mercado Pago (campo "Site"),
  ela precisa estar publicada — é a URL que o painel pede para ativar as
  credenciais de produção das aplicações "NBG Cut" e "NBG Cut Assinaturas".

## O que NÃO há neste site

- Nenhum depoimento, número de usuários ou avaliação inventados.
- Nenhum link de checkout inventado.
- Nenhuma credencial, token ou chave.
