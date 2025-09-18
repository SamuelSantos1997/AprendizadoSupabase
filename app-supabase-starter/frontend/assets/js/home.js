(async () => {
  const sb = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  const { data: { user } } = await sb.auth.getUser();
  if (!user) location.href = 'index.html';

  const { data: profile } = await sb.from('profiles').select('*').eq('id', user.id).single();
  document.getElementById('helloUser').textContent = 'Olá, ' + (profile?.name || user.email);
  document.getElementById('btnSair').addEventListener('click', async () => {
    await sb.auth.signOut();
    location.href = 'index.html';
  });
})();