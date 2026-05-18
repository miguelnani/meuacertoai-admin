# Meu Acerto AI — Painel Administrativo

Painel administrativo da plataforma Meu Acerto AI, construído com React + Vite.

## Stack

- React 18 + React Router 6
- Recharts (gráficos)
- PapaParse (exportação CSV)
- Vite (build tool)

---

## Instalação local

```bash
# Instale as dependências
npm install

# Rode em desenvolvimento
npm run dev

# Build para produção
npm run build
```

O painel roda em `http://localhost:5173` por padrão.

---

## Deploy no GitHub Pages

1. Instale o plugin de deploy:
```bash
npm install --save-dev gh-pages
```

2. Adicione ao `package.json`:
```json
{
  "homepage": "https://<seu-usuario>.github.io/<seu-repo>",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

3. Ajuste o `vite.config.js`:
```js
export default defineConfig({
  base: '/<seu-repo>/',
  ...
})
```

4. Faça o deploy:
```bash
npm run deploy
```

---

## Deploy na Vercel / Netlify

Faça o build com `npm run build` e aponte o diretório `/dist` como saída.

Para SPAs (React Router), configure o rewrite:
- **Netlify**: crie `public/_redirects` com `/* /index.html 200`
- **Vercel**: crie `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Credenciais de acesso

| Nome | E-mail | Senha |
|------|--------|-------|
| Miguel Nani | miguelnani18@gmail.com | meuacertoai@2026 |
| Dants Lourenço | dantslourenco@gmail.com | meuacertoai@2026 |

---

## Análise IA (Claude API)

Para usar a análise profunda de casos via IA:

1. Acesse um caso e clique em **"Executar análise profunda"**
2. Insira sua chave da API Anthropic (`sk-ant-...`)
3. A chave fica salva localmente no navegador

Obtenha sua chave em: https://console.anthropic.com

---

## Funcionalidades

- ✅ Login com credenciais fixas + session storage
- ✅ Lista de casos com filtros (categoria, lead, status, busca)
- ✅ Classificação automática: Lead Quente / Lead Frio
- ✅ Análise profunda via Claude AI por caso
- ✅ Exportação CSV e JSON dos casos
- ✅ Relatórios com gráficos (linha, pizza, barras)
- ✅ Gestão de usuários (adicionar, editar, remover)
- ✅ Identidade visual Meu Acerto AI (#0F172A, #F97316)
