(async () => {
  const sb = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  const { data: { user } } = await sb.auth.getUser();
  if (!user) location.href = 'index.html';

  const u = await sb.from('profiles').select('name').eq('id', user.id).single();
  document.getElementById('rankUser').textContent = (u.data?.name || 'Usuário').split(' ')[0];

  const ul = document.getElementById('listaRanking');
  ul.innerHTML = 'Carregando...';

  // Ranking por número de avaliações (sum(rate))
  const { data, error } = await sb.rpc('get_places_ranking');
  if (error) { ul.innerHTML = 'Erro: ' + error.message; return; }

  ul.innerHTML = '';
  data.forEach((row, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>#${i+1} ${row.name}</strong> — score: ${row.score}`;
    ul.appendChild(li);
  });
})();