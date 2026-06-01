// SCROLL DO BOTÃO
function scrollToForm(){
    document.getElementById("contato").scrollIntoView({
        behavior:"smooth"
    });
}

// MOEDA DIGITAL
let saldo = 150;

function comprar(valor){

    if(saldo >= valor){
        saldo -= valor;

        document.getElementById("saldo").innerText = saldo;

        alert("Compra realizada com sucesso!");
    }else{
        alert("Saldo insuficiente!");
    }

}