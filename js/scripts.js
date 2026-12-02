//Saudação Usuário 
const agora = new Date(); //Pega data e hora do computador
const hora = agora.getHours(); //Extrai só a hora
console.log("Hora atual:" + hora); //Exibe a hora no console

let mensagem; //Mensagem de saudação do usuário

//Verifica qual a saudação adequada
if(hora < 12){

    mensagem = "Bom dia!";

}else if(hora >= 12 && hora <= 18){

    mensagem = "Boa tarde!";

}else if(hora >= 18){

    mensagem = "Boa noite!";

}

const saudacao = document.querySelector("#saudacao"); //Localiza o parágrafo da saudacao
saudacao.textContent = mensagem; //Exibe a mensagem no parágrafo
//document.getElementById("saudacao").textContent = mensagem; //Outra forma de fazer

/*MENU HAMBURGUER*/
const botaoMenu = document.querySelector(".menu-toggle"); // Localiza o botão ☰
const menu = document.querySelector(".menu"); // Localiza o menu de links
 
// "Quando o botão for clicado, execute esta função"
botaoMenu.addEventListener("click", function () {
  menu.classList.toggle("aberto"); // Se a classe "aberto" não existe, adiciona; se existe, remove
});
 
// Bônus: fechar o menu ao clicar em um link
const links = document.querySelectorAll(".menu a"); // Localiza TODOS os links do menu
 
links.forEach(function (link) {

    link.addEventListener("click", function () {

        menu.classList.remove("aberto"); // Remove a classe: o menu se fecha
    });
});

const botaoTrocarTema = document.querySelector('.botaoTrocarTema'); //Localiza o botao pra trocar o tema
const body = document.querySelector('.body'); //Localiza o body para fazer a mudança de cores

botaoTrocarTema.addEventListener("click", function (){ //Usado para colocar o que o botao vai fazer quando for clicado

    body.classList.toggle('claro');//Trocar a classe do body para "body claro" no HTML

    if(body.classList.contains('claro')){//Se a classe do body possuir "claro" no nome

        botaoTrocarTema.textContent = '☾';//Trocar o texto/emoji(nesse caso) para o de lua

    }else{

        botaoTrocarTema.textContent = '☼';//Caso nao esteja no tema claro, trocar o emoji para o de sol

    }

});

