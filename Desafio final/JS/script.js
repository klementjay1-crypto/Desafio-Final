function pesquisar(){
    let valor = document.getElementById("pesquisar").value.toLowerCase();

    if(valor==="início"){
        location.href = "../HTML/index.html";
    } else if(valor==="cadastro"){
        location.href = "../HTML/index2.html";
    } else if(valor==="produtos"){
        location.href = "../HTML/index3.html";
    } else{
        alert("página não encontrada")    
    }
}

document.getElementById ("pesquisar"). addEventListener("keydown", function(event){
    if (event.key=== "Enter") {
        event.preventDefault();
        pesquisar();
    }
});

/*------------------------------------------------------------*/

const formulariocompleto = document.getElementById ("formulariocompleto")

formulariocompleto.addEventListener("submit", (e) =>{
    e.preventDefault();

const nomeTutor = document.getElementById("nametutor").value;
const telefone = document.getElementById("number").value;
const genero = document.getElementById("genero").value;
const endereco = document.getElementById("endereço").value;
const data = document.getElementById("date").value;
const nomePet = document.getElementById("namepet").value;
const idade = document.getElementById("idade").value;
const porte = document.getElementById("porte").value;

const dados = {
  nomeTutor,
  telefone,
  genero,
  endereco,
  data,
  nomePet,
  idade,
  porte
};


let cadastros = JSON.parse (localStorage.getItem("dados")) || [];
if (!Array.isArray(cadastros)) {
    cadastros = [];
}

cadastros.push(dados);

localStorage.setItem("dados", JSON.stringify(cadastros));

formulariocompleto.reset();

});;

/*-------------------------------------------------------------------------------*/