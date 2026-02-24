CityPlaces — Mobile-Style App (Frontend + Backend + Supabase)
A simple project based on a mobile app layout: login/register, Home, Places, Ranking, and Profile.
🔧 Stack

Frontend: HTML + CSS + Vanilla JS + supabase-js (Auth + DB)
Backend: Node.js + Express (JWT validation and endpoints)
Database: Supabase (Auth, Tables, RPC for ranking)

📂 Project Structure
frontend/
  index.html         # Login / Register
  home.html          # Home with "Hello, Name" header + Logout
  locais.html        # Basic Places CRUD
  ranking.html       # Places ranking (RPC)
  perfil.html        # Profile editing
  assets/css/app.css
  assets/js/*.js

backend/
  src/server.js
  src/middleware/auth.js
  src/routes/{places,profile,ranking}.js
  .env.example

supabase_schema.sql  # Table definitions and RLS policies
▶️ How to Run
1. Supabase

Create a Supabase project and copy the URL, anon key, and service role key.
Run the contents of supabase_schema.sql in the SQL editor tab.

2. Frontend

Edit frontend/assets/js/config.js with your SUPABASE_URL and SUPABASE_ANON_KEY.
Open frontend/index.html in your browser (use a Live Server extension if preferred).

3. Backend

Navigate to the backend folder: cd backend
Install dependencies: npm i
Copy .env.example to .env and fill in SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
Start the dev server: npm run dev (default port: 5173)

4. Using the Backend (Optional)

The UI communicates directly with Supabase for simple operations.
The backend is ready for scenarios that require elevated roles or server-side token validation (e.g., admin actions).
To call the backend from the frontend, send the header Authorization: Bearer <jwt> — retrieve the token via supabase.auth.getSession().
You can extend any page to consume your own API endpoints.

✨ Notes

Fixed bottom navigation bar (Home / Places / Ranking / Profile), mobile app style.
Authentication via email and password using Supabase Auth.
Places: create and list places.
Ranking: powered by the SQL function get_places_ranking.
Profile: updates name and bio in the profiles table.
RLS policies are configured for baseline security.

🚀 Deployment

Push to a GitHub repository and enable GitHub Pages to serve the frontend/ folder.
For the API, deploy to Render, Fly.io, or Railway using the environment variables from your .env file.
