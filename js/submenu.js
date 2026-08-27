let botaoSubmenuCondicional = document.getElementById('botao-condicional');
let conteudosubmenucondicional = document.getElementById('sub-condicional');

let botaoSubmenuRepeticao = document.getElementById('botao-repeticao');
let conteudosubmenurepeticao = document.getElementById('sub-repeticao');

let botaoSubmenuArray = document.getElementById('botao-array');
let conteudosubmenuarray = document.getElementById('sub-array');

let botaoSubMenuIndex = document.getElementById('botao-index')
let conteudosubmenuindex = document.getElementById('sub-index')

botaoSubmenuCondicional.addEventListener('click', function(){

    conteudosubmenucondicional.classList.toggle('mostrar-submenu');

})
botaoSubmenuRepeticao.addEventListener('click', function(){
    conteudosubmenurepeticao.classList.toggle('mostrar-submenu');
})
botaoSubmenuArray.addEventListener('click', function(){
    conteudosubmenuarray.classList.toggle('mostrar-submenu');
})
botaoSubMenuIndex.addEventListener('click', function(){
    conteudosubmenuindex.classList.toggle('mostrar-submenu');
})
