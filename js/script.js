// const staPiovendo = true; 
// const faCaldo = false; 

// if ( staPiovendo ) {
//     console.log("Piove");
// } else {
//     console.log("Non piove");
// }

// if ( faCaldo ) {
//     console.log("Fa caldo");
// } else {
//     console.log("Non fa caldo");
// }

// if ( staPiovendo === true && faCaldo === true){
//     console.log("Piove e fa caldo!")
// } 

// if ( staPiovendo !== true || faCaldo === true ) {
//     console.log("Andiamo al mare");
// }

// let numero = prompt("Inserisci il numero che vuoi paragonare a 50");
// numero = parseInt(numero);  // il numero di tipo Number se era un numero, NaN se invece non era un numero

// if ( isNaN(numero) ){
//     console.log("L'utonte non ha inserito un numero, mi dispiace ma non posso compararlo")
// } else if ( numero > 50 ){
//     console.log(`Il numero ${numero} e' maggiore di 50`);
// } else {
//     console.log(`Il numero ${numero} e' minore di 50`);
// }

// const primaParola = prompt("inserisci una parola");
// const secondaParola = prompt("inserisci un'altra parola");

// console.log(`L'utente ha inserito due parole: "${primaParola}" e "${secondaParola}"`);

// if ( primaParola.length > secondaParola.length){
//     console.log("La prima parola e' la piu' lunga delle due");
// } else if ( primaParola.length < secondaParola.length) {
//     console.log("La seconda parola e' la piu' lunga delle due");
// } else {
//     console.log("La due parole condividono la medesima lunghezza");
// }

// ! controlliamo se un numero e' pari o dispari
// const numeroUtente = parseInt(prompt("inserisci un numero"));

// console.log( numeroUtente % 2 == 0)

// a % b => a / b quando mi da' di resto? 

const pariValue = "pari";
const dispariValue = "dispari";
//  chiediamo all'utente se scegliere pari o dispari?
let sceltaUtente = prompt("Scegli tra pari o dispari");

if (sceltaUtente !== pariValue && sceltaUtente !== dispariValue ){
    sceltaUtente = pariValue;
}

//  si estraggono i numeri 
// chiediamo all'utente un numero
const numeroUtente = parseInt(prompt("Inserisci da 1 a 5"));

// generiamo "randomicamente" un numero per l'IA
const numeroMacchina = Math.floor(Math.random() * 5) + 1;

console.log(`L'utente ha selezionato ${sceltaUtente}, e numero ${numeroUtente}, mentre la macchina ha generato ${numeroMacchina}`);
// sommiamo i numeri
const result = numeroUtente + numeroMacchina;

let resultString;

if (result % 2 === 0){ // se e' pari
    resultString = "pari";
} else { // se invece e' dispari
    resultString = "dispari";
}

// se la parita' della somma corrisponde alla scelta dell'utente
if ( resultString === sceltaUtente) {
    // allora ha vinto
    console.log("HAI VINTO!! ANCORA POSSIAMO DICHIARARCI LIBERE E LIBERI!");
} else {
    // altrimenti ha vinto LA MACCHINA.
    console.log("Hanno vinto le macchine! E adesso 10010111101010 100110 101 01101010 10");
}



