(() => {
  const sb = supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);

  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');
  const toSignup = document.getElementById('toggleToSignup');
  const toLogin = document.getElementById('toggleToLogin');

  if (toSignup) toSignup.addEventListener('click', (e)=>{e.preventDefault(); loginForm.classList.add('hidden'); signupForm.classList.remove('hidden');});
  if (toLogin) toLogin.addEventListener('click', (e)=>{e.preventDefault(); signupForm.classList.add('hidden'); loginForm.classList.remove('hidden');});

  if (loginForm) loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const { data, error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return alert('Erro: ' + error.message);
    location.href = 'home.html';
  });

  if (signupForm) signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('su_name').value.trim();
    const email = document.getElementById('su_email').value.trim();
    const password = document.getElementById('su_password').value.trim();
    const { data, error } = await sb.auth.signUp({ email, password });
    if (error) return alert('Erro: ' + error.message);

    // Cria/atualiza perfil mínimo
    const session = (await sb.auth.getSession()).data.session;
    if (session?.user) {
      await sb.from('profiles').upsert({ id: session.user.id, name, bio: '' });
    }
    alert('Conta criada! Você já pode fazer login.');
    location.href = 'index.html';
  });
})();