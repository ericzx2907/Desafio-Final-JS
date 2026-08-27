let botaoMenu = document.getElementById('botao');
let conteudoMenu = document.getElementById('conteudo');

botaoMenu.addEventListener('click', function() {
  conteudoMenu.classList.toggle('mostrar');
});

window.addEventListener('click', function(event) {
  if (!event.target.contains(event.target) && !event.target.matches('#botao')) {
    if (conteudoMenu.classList.contains('mostrar')) {
      conteudoMenu.classList.remove('mostrar');
    }
  }
});
