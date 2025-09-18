(async () => {
  const sb = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
  const { data: { user } } = await sb.auth.getUser();
  if (!user) location.href = 'index.html';

  const nomeTopo = document.getElementById('perfilNomeTopo');
  const nome = document.getElementById('pf_nome');
  const bio = document.getElementById('pf_bio');
  const form = document.getElementById('formPerfil');

  async function load() {
    const { data: p } = await sb.from('profiles').select('*').eq('id', user.id).single();
    nomeTopo.textContent = (p?.name || 'Usuário').split(' ')[0];
    nome.value = p?.name || '';
    bio.value = p?.bio || '';
  }

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const { error } = await sb.from('profiles').upsert({ id: user.id, name: nome.value.trim(), bio: bio.value.trim() });
    if (error) return alert(error.message);
    alert('Perfil salvo!');
    load();
  });

  load();
})();