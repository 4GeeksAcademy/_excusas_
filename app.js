const who =["mi perra" ,"mi amigo" ,"mi madre", "mi vecino"];
const action =["rompio" ,"comio" ,"robo" ,"perdio"];
const what =["mi ordenador" ,"mi silla" ,"mi coche" ,"mis cuadernos"];
const when =["hoy" ,"ayer" ,"esta mañana" ,"esta tarde"];


function generarElementoAleatorio (cualquierArray){
    const indiceArrays = Math.floor(Math.random()*cualquierArray.length);

    return cualquierArray[indiceArrays]
}

function generarExcusa(){
    const quien = generarElementoAleatorio(who);
    const accion=generarElementoAleatorio(action);
    const que = generarElementoAleatorio(what);
    const cuando =generarElementoAleatorio(when);

    const excusaCompleta =`${quien} ${accion} ${que} ${cuando}`;
   
    return excusaCompleta;

}

window.onload= function(){
    const fraseLista= generarExcusa();
    document.getElementById('excuse').innerHTML = fraseLista;
}
