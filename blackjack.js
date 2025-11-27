function random(min, max) {
    return Math.floor(Math.random() * (max - min + 1) ) + min;
}


let tuSuma= 0 
let dealerSuma = 0 

let yourcard= 0
let dealercard= 0

let retirarse = false
let fin = false
let PrimeraApuesta = true

// let cartaPlayerRL= document.getElementById("player")
// let cartaDealerRL= document.getElementById("dealer")

let sumaDealerRL = document.getElementById("sumaDealer")
let sumaPlayerRL = document.getElementById("sumaPlayer")

let conteoCartasPlayerRL = document.getElementById("cartasPlayer")
let conteoCartasDealerRL = document.getElementById("cartasDealer")
let resultadoRL = document.getElementById("result")
let nombreRL = document.getElementById("nombre")
let roundsRL = document.getElementById("rounds")
let textoApuestaRL = document.getElementById("TextoApuesta")
let ocultarRL = document.getElementById("ocultar")
let HighestScoreRL = document.getElementById("HighestScore")
let SacaAsRL = document.getElementById("SacaAs")
let SacaAsBotonesRL = document.getElementById("SacaAsBotones")
let BotonApuestaRL = document.getElementById("BotonApuesta")

let reyesplayer= false
let reyesdealer= false
let Asplayer = false
let AsDealer = false
let Dinero = 200
let DineroApostado = 0
let rounds = 0


let nombrePlayer = localStorage.getItem("NombrePlayer")

nombreRL.textContent = nombrePlayer + ": $" + Dinero
mejorPLayer = localStorage.getItem("MejorPlayer")==null? nombrePlayer:localStorage.getItem("MejorPlayer")
mejorCantidad = localStorage.getItem("MejorPlayer")==null? '200':localStorage.getItem("MejorCantidad")

HighestScoreRL.textContent += mejorPLayer + ": $" + mejorCantidad

function colorRandom(){
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`
}


setInterval(() => {
    document.body.style.background = colorRandom()
}, 1000);



let AsignarCartaNumero = (numero) =>{
    let n = parseInt(numero);
    switch(n){
        case 2: return "Dos";
        case 3: return "Tres";
        case 4: return "Cuatro";
        case 5: return "Cinco";
        case 6: return "Seis";
        case 7: return "Siete";
        case 8: return "Ocho";
        case 9: return "Nueve";
        case 10: return "Diez";
        case 11: return "J";
        case 12: return "Q";
        case 13: return "K";
        case 14: return "AS"
    }
}
let AsignarPalo = (n) =>{
    switch(n){
        case 1: return "Pica";
        case 2: return "Corazon";
        case 3: return "Trebol";
        case 4: return "Diamante";
    }
}


// let Enter = (event) =>{
//     if (event.key == 'Enter'){
//         apuesta()
//     } 
// }



function SacaAS(){
    return new Promise((resolve)=>{
        SacaAsRL.classList.remove('none')
        SacaAsBotonesRL.classList.remove('none')
        let paloAleatorio = AsignarPalo(random(1,4))
        document.getElementById("CartitaPlayer").innerHTML =
        `<image src="ImagenesCartas/AS/${paloAleatorio}.JPG" class="card"></image>`

        document.getElementById("Vale1").onclick = ()=> {
            resolve(1)
            SacaAsRL.classList.add('none')
            SacaAsBotonesRL.classList.add('none')
        }
        document.getElementById("Vale10").onclick = ()=> {
            resolve(10)
            SacaAsRL.classList.add('none')
            SacaAsBotonesRL.classList.add('none')
        } 
    })
    
}



document.body.addEventListener('keydown',(event)=>{

    if(!PrimeraApuesta && event.key == 'Enter') {
        givecard()
        return
    }
    if(event.key == 'g') {
        GiveUp()
        return
    }
    if(event.key == 'n') {
        restart()
        return
    }

    if(event.key== 'Enter' && PrimeraApuesta){
        apuesta()
        return
    }

        // switch(event.key){
    //     case('Enter'): givecard()
    //     case('g'): GiveUp()
    //     case('n'): restart()
    // }
})


textoApuestaRL.onkeyup = (event) =>{
    resultadoRL.innerText = "Apuesta: $" + textoApuestaRL.value
}




function apuesta(){
    DineroApostado = parseInt(textoApuestaRL.value) 
    if(isNaN(DineroApostado) || DineroApostado > Dinero){
        resultadoRL.textContent = "Apuesta Invalida"
        return;
    }

    resultadoRL.innerText = "Apuesta: " + textoApuestaRL.value
    PrimeraApuesta = false
    nombreRL.textContent = nombrePlayer + ": $" + (Dinero-DineroApostado)
    givecard()
    ocultarRL.classList.add('none')
}



function givecard(){
    if(PrimeraApuesta){
        resultadoRL.textContent ="Primero debe iniciar la apuesta"
        return;
    }

    if(fin){
        resultadoRL.textContent = "Apreta Nueva Apuesta para iniciar otro"
        return;
    }

    if(tuSuma<21 && dealerSuma<21){
        if(!retirarse){
            yourcard= random(2,14)
            actualizarPlayer(yourcard)
        }
        dealercard= random(2,14)
        actualizarDealer(dealercard)
        resultadoRL.innerText = "Apuesta: $" + DineroApostado
    }
    if (tuSuma >= 21 || dealerSuma >= 21) resultado()
}


async function actualizarPlayer(CartaNumeroPlayer){
    switch (CartaNumeroPlayer){
        case 11: {reyesplayer= true; CartaNumeroPlayer = 10; break}
        case 12: {reyesplayer= true; CartaNumeroPlayer = 10; break}
        case 13: {reyesplayer= true; CartaNumeroPlayer = 10; break}
        case 14: {Asplayer = true ;CartaNumeroPlayer = await SacaAS();}
    }


    if(tuSuma===0){
        conteoCartasPlayerRL.textContent+= CartaNumeroPlayer
    }else{
        conteoCartasPlayerRL.textContent+= ' - ' + CartaNumeroPlayer
    } 
    tuSuma += CartaNumeroPlayer

    let cartaNumeroPlayer = 0;

    if(!Asplayer){
        cartaNumeroPlayer = reyesplayer? AsignarCartaNumero(random(11,13)):AsignarCartaNumero(CartaNumeroPlayer)
        let paloPlayer = AsignarPalo(random(1,4))
        document.getElementById("CartitaPlayer").innerHTML =
        `<image src="ImagenesCartas/${cartaNumeroPlayer}/${paloPlayer}.JPG" class="card"></image>`
    }
    sumaPlayerRL.textContent = "Suma: "+ tuSuma
    reyesplayer = false
    Asplayer = false
}


// hay que ver si puede crearse un "actualizar()" de forma independiente
function actualizarDealer(CartaNumeroDealer){
    switch (CartaNumeroDealer){
        case 11: {reyesdealer= true; CartaNumeroDealer = 10;}
        case 12: {reyesdealer= true; CartaNumeroDealer = 10;}
        case 13: {reyesdealer= true; CartaNumeroDealer = 10;}
        case 14: {AsDealer = true; CartaNumeroDealer = 10;}
    }


    if(dealerSuma === 0){
        conteoCartasDealerRL.textContent+= CartaNumeroDealer
    }else{
        conteoCartasDealerRL.textContent+= ' - ' + CartaNumeroDealer
    }
    dealerSuma+= CartaNumeroDealer
    let cartaNumeroDealer = 0

    if(!AsDealer) cartaNumeroDealer = reyesdealer? AsignarCartaNumero(random(11,13)): AsignarCartaNumero(CartaNumeroDealer)
    else cartaNumeroDealer = AsignarCartaNumero(14)
    
    let paloDealer = AsignarPalo(random(1,4))
    document.getElementById("CartitaDealer").innerHTML =
    `<image src="ImagenesCartas/${cartaNumeroDealer}/${paloDealer}.JPG" class="card"></image>`
    sumaDealerRL.textContent = "Suma Dealer: " + dealerSuma
    reyesdealer = false
    AsDealer = false 
}





 
function resultado(){
    if (tuSuma=== 21 && dealerSuma==21){
        resultadoRL.textContent= "El resultado es Empate"
    }else if ((tuSuma===21 && dealerSuma!=21)||(dealerSuma>21 && tuSuma<21)){
            if (tuSuma===21 && dealerSuma!=21){
                resultadoRL.textContent= "BlackJack"
            } else resultadoRL.textContent= "Has ganado"
            Dinero += DineroApostado
        }
    else if ((tuSuma!=21 && dealerSuma===21)||(tuSuma>21)){
        if (tuSuma!=21 && dealerSuma===21){
            resultadoRL.textContent= "Has perdido, BlackJack del dealer"
        }
        else resultadoRL.textContent= "Has perdido"
        Dinero -= DineroApostado
        }
    

    if(Dinero > mejorCantidad){
        localStorage.setItem("MejorCantidad", JSON.stringify(Dinero))
        localStorage.setItem("MejorPlayer", nombrePlayer)
        HighestScoreRL.textContent = "Highest Score: "+ nombrePlayer +": $" + Dinero
    }



    
    rounds += 1 
    roundsRL.textContent += "round " + rounds +", $"+ Dinero + " "
    nombreRL.textContent = nombrePlayer + ": $" + Dinero
    fin =  true

    

}







function GiveUp(){

    if (fin){
        resultadoRL.textContent = "Apreta Nueva Apuesta para iniciar otro"
        return
    }

    if(PrimeraApuesta){
        resultadoRL.textContent ="Primero debe iniciar la apuesta"
        return
    }


    if(retirarse){
        resultadoRL.textContent = "Ya te has retirado"
        return
    }


    if (tuSuma < 17){
        resultadoRL.textContent = "Solo puedes retirarte con suma de 17 o mas"
    }else{
        resultadoRL.textContent = "Jugador retirado"
        retirarse = true
    }
}



function restart(){
        if(tuSuma < 21 && dealerSuma <21){
            resultadoRL.textContent = "Debe terminar la ronda"
            return
        }

        document.getElementById("CartitaDealer").innerHTML = ``
        document.getElementById("CartitaPlayer").innerHTML = ``

        sumaDealerRL.textContent = "Suma Dealer: "
        sumaPlayerRL.textContent = "Suma: "

        conteoCartasPlayerRL.textContent= "Cartas: "
        conteoCartasDealerRL.textContent="Cartas: "

        resultadoRL.textContent=" "

        tuSuma = 0 
        dealerSuma = 0
        retirarse = false
        fin = false
        PrimeraApuesta = true
        ocultarRL.hidden = false
        DineroApostado = 0
        ocultarRL.classList.remove('none')

        if(Dinero == 0){    
            resultadoRL.textContent = "Te vamos a dar mas plata por pijin"
            Dinero = 200
            nombreRL.textContent = nombrePlayer + ": $" + Dinero
        }


}



