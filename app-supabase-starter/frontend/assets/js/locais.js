(async () => {
  const sb = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  const { data: { user } } = await sb.auth.getUser();
  if (!user) location.href = 'index.html';

  const shortNameEl = document.getElementById('shortName');
  const { data: profile } = await sb.from('profiles').select('name').eq('id', user.id).single();
  shortNameEl.textContent = (profile?.name || 'Usuário').split(' ')[0];

  const list = document.getElementById('listaLocais');
  const form = document.getElementById('novoLocal');

  async function load() {
    list.innerHTML = 'Carregando...';
    const { data, error } = await sb.from('places').select('*').order('created_at', { ascending: false });
    if (error) { list.innerHTML = 'Erro ao carregar.'; return; }
    list.innerHTML = '';
    data.forEach(p => {
      const li = document.createElement('li');
      li.innerHTML = `<strong>${p.name}</strong><br><small>${p.address || ''}</small>`;
      list.appendChild(li);
    });
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('nomeLocal').value.trim();
    const address = document.getElementById('enderecoLocal').value.trim();
    const { error } = await sb.from('places').insert({ name, address, owner: user.id });
    if (error) return alert(error.message);
    form.reset();
    load();
  });

  load();
})();