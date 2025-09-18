// Marca a aba ativa no rodapé automaticamente
(function(){
  const nav = document.querySelector('.bottombar');
  if(!nav) return;
  const path = location.pathname.split('/').pop();
  const links = nav.querySelectorAll('a');
  links.forEach(a => {
    if (a.getAttribute('href') === path) {
      a.setAttribute('href', a.getAttribute('href') + '%ACTIVE%');
    }
  });
})();