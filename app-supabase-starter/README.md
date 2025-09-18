# CityPlaces — App estilo "mobile" (Frontend + Backend + Supabase)

Projeto simples baseado no seu esboço: login/cadastro, Home, Locais, Ranking e Perfil.

## 🔧 Stack
- **Frontend:** HTML + CSS + JS (vanilla) + supabase-js (Auth + DB)
- **Backend:** Node.js + Express (validação do JWT e endpoints)
- **Banco:** Supabase (Auth, Tabelas, RPC para ranking)

## 📂 Estrutura
```
frontend/
  index.html         # Login/Cadastro
  home.html          # Home c/ topo "Olá, Nome" + Sair
  locais.html        # CRUD básico de locais
  ranking.html       # Ranking de locais (RPC)
  perfil.html        # Edição de perfil
  assets/css/app.css
  assets/js/*.js
backend/
  src/server.js
  src/middleware/auth.js
  src/routes/{places,profile,ranking}.js
  .env.example
supabase_schema.sql  # Crie as tabelas e políticas
```

## ▶️ Como rodar
1. **Supabase**
   - Crie o projeto e copie `URL` e chaves (`anon` e `service role`).
   - Execute o conteúdo de **`supabase_schema.sql`** na aba SQL.
2. **Frontend**
   - Edite `frontend/assets/js/config.js` com `SUPABASE_URL` e `SUPABASE_ANON_KEY`.
   - Abra `frontend/index.html` no navegador (use uma extensão de live server se preferir).
3. **Backend**
   - `cd backend`
   - `npm i`
   - Copie `.env.example` para `.env` e preencha `SUPABASE_URL` e `SUPABASE_SERVICE_ROLE_KEY`.
   - `npm run dev` (porta padrão **5173**).
4. **Usando o backend (opcional)**
   - A UI usa **supabase direto** para operações simples.
   - O backend está pronto para cenários que exigem segredo/role (ex.: admin) e validação do token.
   - Para chamar seu backend do frontend, envie o header `Authorization: Bearer <jwt>` (pegue com `supabase.auth.getSession()`).
   - Você pode estender as páginas para usarem a API própria.

## ✨ Notas
- Layout com barra inferior fixa (Home / Locais / Ranking / Perfil), estilo app.
- Autenticação: email + senha com Supabase.
- `Locais`: cria e lista locais.
- `Ranking`: usa a função SQL `get_places_ranking`.
- `Perfil`: atualiza `name` e `bio` na tabela `profiles`.
- Políticas RLS criadas para segurança mínima.

## 🚀 Publicação
- Suba para um repositório no GitHub e ative o GitHub Pages para servir `frontend/`.
- Para a API, use render.com, fly.io ou Railway com as variáveis de ambiente do `.env`.

Bom dev! 🎯
