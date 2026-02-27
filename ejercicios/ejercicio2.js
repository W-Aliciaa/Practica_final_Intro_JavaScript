console.log("Ejercicio 2: Cazador de bugs");

//1. Identifica el bug - ¿Qué está mal?
/*
    La función ahora mismo solo cuenta las vocales que sean minúsculas

*/
//2. Explica el problema - ¿Por qué no cuenta todas las vocales?
/*
    Porque no tiene en cuenta las mayusculas

*/
//3. Arregla el código - Corrígelo para que funcione correctam

//CODIGO BIEN HECHO
function countVowels(text){
    const vowels = ["a", "e", "i", "o", "u"];
    const textLower = text.toLowerCase();
    let counter = 0;

    for(let i = 0; i < text.length; i++){
        
        if(vowels.includes(textLower[i])){
            counter ++;
        }
    };
    return counter;
}

const phrase = "Antes no programaba. Ahora si!";
const result = countVowels(phrase);
console.log(`La frase tiene ${result} vocales`);


//2.2
console.log("Ejercicio 2.2: Cazador de bugs");

//1. Identifica el bug - ¿Por qué se modifica el array original?
/*
    Porque esta modificando directamente el parámetro que le dan en la función
*/
//2. Explica el concepto - ¿Qué significa "pasar por referencia"?
/*
    Que no se crea una copia, si no que se trabaja sobre el mismo parámetro en memoria
*/
//3. Arregla el código - Haz que NO modifique el original

function duplicateNumbers(numbers){

    let duplicates = []

    for(let i = 0; i < numbers.length; i++){
        
        duplicates.push(numbers[i] * 2);

    }
    return duplicates;
}

const original = [1, 2, 3, 4, 5];
const duplicated = duplicateNumbers(original);

console.log("Original: ", original);
console.log("Duplicated: ", duplicated);



//4. Bonus: Reescríbelo usando .map()
function duplicateNumbersMap(numbers){

    duplicatesMap = numbers.map(n => n * 2);

    return duplicatesMap;
}

const originalMap = [1, 2, 3, 4, 5];
const duplicatedMap = duplicateNumbersMap(original);

console.log("Original: ", originalMap);
console.log("Duplicated: ", duplicatedMap);