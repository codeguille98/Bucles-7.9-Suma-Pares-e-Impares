/* <input type="text" id="numeros" placeholder="Ej: 1,2,3,4,5,6">
<button onclick="calcularSumas()">Calcular</button>

<p id="resultado"></p>


 */

const NUMEROS = document.getElementById("numeros");
const RESULTADO = document.getElementById("resultado")


function calcularSumas() {

    
    const array = NUMEROS.value.split(",");

    let sumaPares = 0;
    let sumaImpares = 0;

    for (let i = 0; i < array.length; i++) {
        const num = Number(array[i].trim());

        if (num % 2 === 0) {
            sumaPares += num;
        } else {
            sumaImpares += num;
        }
    }

        RESULTADO.innerText = "Suma pares: " + sumaPares + " | Suma impares: " + sumaImpares;
}
       
