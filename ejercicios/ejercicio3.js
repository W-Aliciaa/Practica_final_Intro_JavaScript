console.log("Ejercicio 3: Transformaciones");

const data = [
    {
        id: 1,
        nombre: 'Juan',
        habilidades: ['JavaScript', 'HTML', 'CSS'],
        proyectos: [
            { id: 1, nombre: 'Proyecto 1' },
            { id: 2, nombre: 'Proyecto 2' }
        ]
    },
    {
        id: 2,
        nombre: 'María',
        habilidades: ['Python', 'SQL', 'Django'],
        proyectos: [
            { id: 3, nombre: 'Proyecto 3' },
            { id: 4, nombre: 'Proyecto 4' }
        ]
    },
    {
        id: 3,
        nombre: 'Miriam',
        habilidades: ['UX', 'Figma', 'HTML', 'JavaScript'],
        proyectos: [
            { id: 5, nombre: 'Proyecto 1' },
            { id: 6, nombre: 'Proyecto 4' }
        ]
    }
];


//1. Filtrar desarrolladores que tengan "JavaScript" como habilidad.

function developersJavaScript(datas){
    let javascriptDevelopers = datas.filter(dev => dev.habilidades.includes("JavaScript"));

    return javascriptDevelopers;
}

console.log(developersJavaScript(data));

//2. Extraer un array con TODOS los nombres de proyectos (sin duplicados)

function projects_no_duplicates(datas){

    let duplicates =[]
    for(let i = 0; i < datas.length; i++){

        const projects = datas[i].proyectos;
        
        for (let j = 0; j < projects.length; j++) {
            duplicates.push(projects[j].nombre);
        }
    }
    withoutDuplicates = [...new Set(duplicates)];
    return withoutDuplicates;
}

console.log("Proyectos sin duplicados: ", projects_no_duplicates(data));