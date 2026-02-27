console.log("Ejercicio 4: Arreglar bug asíncrono");



//1. Identifica el problema (¿por qué da undefined?)
/*
    Porque la función es asíncrona. Se hace el return del usera antes de que el
    setTimeout se ejecute
*/
//2. Explica qué es la asincronía y por qué causa este problema
/*
    Ocurre cuando algunas tareas no se ejecutan de manera inmediata y el programa sigue,
    ejecutando otras cosas mientras espera.
*/
//3. Arréglalo usando Promises

function getUser(id){
    return new Promise((resolve, reject)=>{
        
        console.log("Conseguir usuario...")
        setTimeout(()=>{
            let user;
            if(id === 1){
                user = { id: 1, name: "John Doe"};
                resolve(user);
            }
            else{
                reject("No existe ningun usuario con ese id");
            }
        },2000);

    })
    
}

getUser(1)
    .then(user=>{
        console.log("User: ", user);
    })
    .catch(error =>{
        console.log("Error", error);
    })


//4. Arréglalo también usando async/await


async function getUserAsync(){
    try{
        const userAsync = await getUser(1);
        console.log("User Async:",userAsync);
        
    }
    catch(error){
        console.error(" Esto ha fallado");
    }
}

getUserAsync();