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

document.getElementById("pesquisar"). addEventListener("keydown", function(event){
    if (event.key=== "Enter") {
        event.preventDefault();
        pesquisar();
    }
});

/*------------------------------------------------------------*/

const addcarrinho = document.getElementById("produtos");

addcarrinho.addEventListener("click", (e) => {
    if(e.target.tagName === "BUTTON"){
        const produto = e.target.getAttribute("data-produto");
        let carrinho = JSON.parse(localStorage.getItem("carrinho")) || []
        carrinho.push(produto);
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
        console.log("Produto adicionado ao carrinho:", produto);

        document.getElementById("mensagem").innerHTML =`
        <p><strong>${produto}</strong> foi adicionado ao carrinho!</p>`;
        document.getElementById("modal").style.display="flex";
}});

document.getElementById("fecha-modal").addEventListener ("click", ()=>{
    document.getElementById("modal").style.display="none";
})


/*------------------------------------------------------------*/


