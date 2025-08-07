
//Juego del numero secreto
let numeroSecreto = 0;//variable de ambito global
let intentos = 0;
let listaNumerosSorteados = []; //defnicion de un arreglo o lista vacia
let numeroMaximo = 10;

function asignarTextoElemento(elemento,texto) { //se recibe dos parametros elemento html y texto efectivo
    let elementoHTML = document.querySelector(elemento); //elemento se refiere a h1, p o cualquiera de ellas
    elementoHTML.innerHTML = texto;
    return; //por buena practica una funcion tiene q retornar
}

function verificarIntento() {
   let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value); //con value tenemos disponible el valor
   console.log(intentos);
   if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez':'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');//habilitamos el boton reiniciar
    } else{
        //El usuario no acertó
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');//utilizacion de la funcion asignar
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() { //funcion de borrado de caja de texto
    //primera opcion
   // let valorCaja = document.querySelector('#valorUsuario'); //con selector y capturar por id se utiliza #__valorid
   // valorCaja.value = '';
    //segunda opcion
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado =  Math.floor(Math.random() * numeroMaximo) + 1; //buenas practicas
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Si ya sorteamos todos los numeros
    if (listaNumerosSorteados.length == numeroMaximo) {
     asignarTextoElemento('p','Ya se sortearon todos los números posibles');   
    } else {
        
        //Si el numero generado esta incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) { //includes recorre el array y verifica si el dato existe
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto'); //le damos los parametros de la funcion como elemento y texto
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();//nueva llamda de la función
    intentos = 1;


}

function reiniciarJuego() {
    //limpiar la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();//abarca las anteriores tres condiciones
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled',true);//setar un atrubuto disabled con true
}

condicionesIniciales();