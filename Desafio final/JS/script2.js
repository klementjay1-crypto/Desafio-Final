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

let cadastros = JSON.parse(localStorage.getItem("dados")) || [];
const listacadastros = document.getElementById("lista-cadastros");

cadastros.forEach(cadastro => {
    const card = document.createElement("div");
    card.classList.add ("card");
    card.innerHTML =`
    <h3>${cadastro.nomePet}</h3> 
    <p>Data: ${cadastro.data}</p>`;

    card.addEventListener("click", ()=> {
        document.getElementById("detalhes-cadastro").innerHTML =`
        <p>Tutor: ${cadastro.nomeTutor}</p>
        <p>Telefone: ${cadastro.telefone}</p>
        <p>Gênero: ${cadastro.genero}</p>
        <p>Endereço: ${cadastro.endereco}</p>
        <p>Idade: ${cadastro.idade}</p>
        <p>Porte: ${cadastro.porte}</p>
        `;
        document.getElementById("modal").style.display="flex";
    });

    listacadastros.appendChild(card);

});

document.getElementById("fechar-modal").addEventListener ("click", ()=>{
    document.getElementById("modal").style.display="none";
});