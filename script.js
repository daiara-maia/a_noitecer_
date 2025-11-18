//Seleciona os elementos das luzes
const luzRasa = document.getElementById("Rosa");
const luzRoxa = document.getElementById("Roxa");
const luzAzul = document.getElementById("Azul");
//Botões
const btnRosa = document.getElementById("btnRosa");
const btnRoxa = document.getElementById("btnRoxa");
const btnAzul = document.getElementById("btnAzul");
const btnAutomático = document.getElementById("btnAuto");
const btnParar = document.getElementById("btnParar");
//Variável para o modo automático
let intervalo;

function limpar(){
    luzRasa.className= 'luz';
    luzRoxa.className= 'luz';
    luzAzul.className= 'luz';
}

function acenderVermelho(){
    limpar();
    luzRasa.classList.add("acesa","Rosa");
}

function acenderAmarelo(){
    limpar();
    luzRoxa.classList.add("acesa","Roxa");
}

function acenderVerde(){
    limpar();
    luzAzul.classList.add("acesa","Azul");
}

function modoAutomatico(){
    limpar();
    let estado =0;
    intervalo = setInterval(()=>{
    if(estado ===0) acenderRosa();
    else if (estado === 1) acenderRoxa();
    else if (estado == 2) acenderAzul();
    estado (estado + 1) % 3;
},1000)
}
function parar(){
clearInterval(intervalo);
limpar();
}
btnParar.onclick = parar;
btnAuto.onclick = modoAutomatico;
btnVerde.onclick = acenderAzul;
btnAmarelo.onclick= acenderRoxa;
btnVermelho.onclick = acenderRosa;
