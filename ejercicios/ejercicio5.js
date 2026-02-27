console.log("Ejercicio 5: Gestión de Taller");



const tallerCoches = [
  {
    licensePlate: "1234-ABC",
    brand: "Toyota",
    model: "Corolla",
    year: 2019,
    kilometers: 45000,
    owner: {
      name: "Ana García",
      phone: "+34 612 345 678"
    },
    safety: {
      hasV16Beacon: true,
      v16Approved: true,
      lastITV: "2024-01-10"  // caducada (más de 1 año)
    },
    tires: {
      frontLeft: 2.2,
      frontRight: 2.2,
      rearLeft: 1.7,
      rearRight: 2.0
    },
    visits: [
      { date: "2024-01-10", service: "ITV", cost: 45, description: "ITV pasada con éxito" },
      { date: "2024-06-20", service: "Cambio de aceite", cost: 80, description: "Aceite 5W30 + filtro" }
    ]
  },
  {
    licensePlate: "5678-XYZ",
    brand: "Ford",
    model: "Focus",
    year: 2017,
    kilometers: 98000,
    owner: {
      name: "Carlos López",
      phone: "+34 699 876 543"
    },
    safety: {
      hasV16Beacon: false,
      v16Approved: false,
      lastITV: "2025-03-15"  // vigente
    },
    tires: {
      frontLeft: 1.5,  // baja presión
      frontRight: 2.1,
      rearLeft: 2.0,
      rearRight: 1.4   // baja presión
    },
    visits: [
      { date: "2025-03-15", service: "Revisión general", cost: 120, description: "Frenos + ITV" }
    ]
  },
  {
    licensePlate: "9999-ZZZ",
    brand: "Seat",
    model: "Ibiza",
    year: 2021,
    kilometers: 22000,
    owner: {
      name: "María Torres",
      phone: "+34 655 111 222"
    },
    safety: {
      hasV16Beacon: true,
      v16Approved: true,
      lastITV: "2023-11-01"  // caducada (más de 1 año)
    },
    tires: {
      frontLeft: 2.3,
      frontRight: 2.3,
      rearLeft: 2.1,
      rearRight: 2.2
    },
    visits: []
  },
  {
    licensePlate: "5555-ZZZ",
    brand: "Ford",
    model: "Fiesta",
    year: 2015,
    kilometers: 220000,
    owner: {
      name: "Alberto Torres",
      phone: "+34 654 115 272"
    },
    safety: {
      hasV16Beacon: true,
      v16Approved: true,
      lastITV: "2025-12-05"  // caducada
    },
    tires: {
      frontLeft: 2.5,
      frontRight: 3.0, //Alta presion
      rearLeft: 2.2,
      rearRight: 2.7
    },
    visits: []
  },
  {
    licensePlate: "9999-XXXX",
    brand: "Renault",
    model: "Laguna",
    year: 2000,
    kilometers: 330000,
    owner: {
      name: "Alicia Muñoz",
      phone: "+34 615 145 333"
    },
    safety: {
      hasV16Beacon: true,
      v16Approved: false,
      lastITV: "2021-07-05"  // caducada (más de 1 año)
    },
    tires: {
      frontLeft: 2.1,
      frontRight: 2.0,
      rearLeft: 2.5,
      rearRight: 2.3
    },
    visits: []
  },
  {
    licensePlate: "7584-CJEO",
    brand: "Volkswagen",
    model: "T-one",
    year: 2007,
    kilometers: 11000,
    owner: {
      name: "Luis Prensa",
      phone: "+34 665 888 777"
    },
    safety: {
      hasV16Beacon: false,
      v16Approved: false,
      lastITV: "2020-02-02"  // caducada (más de 1 año)
    },
    tires: {
      frontLeft: 2.3,
      frontRight: 2.3,
      rearLeft: 2.1,
      rearRight: 2.2
    },
    visits: []
  },
  {
    licensePlate: "20252-ASDF",
    brand: "Hyundai",
    model: "Kona",
    year: 1999,
    kilometers: 550000,
    owner: {
      name: "Nuria Lopez",
      phone: "+34 695 444 159"
    },
    safety: {
      hasV16Beacon: true,
      v16Approved: true,
      lastITV: "2023-01-01"  // caducada (más de 1 año)
    },
    tires: {
      frontLeft: 2.8,
      frontRight: 2.5,
      rearLeft: 2.3,
      rearRight: 1.9
    },
    visits: []
  },
  {
    licensePlate: "12358-EROP",
    brand: "Peugeot",
    model: "3008",
    year: 2008,
    kilometers: 1000,
    owner: {
      name: "Marina Lopez",
      phone: "+34 675 102 000"
    },
    safety: {
      hasV16Beacon: false,
      v16Approved: true,
      lastITV: "2000-10-09"  // caducada (más de 1 año)
    },
    tires: {
      frontLeft: 2.0,
      frontRight: 2.1,
      rearLeft: 2.2,
      rearRight: 3.0
    },
    visits: []
  },
  
];

//1. Retorna array con los coches que TIENEN baliza V16.
function getCarsWithBeacon(cars){
    const Beacon = cars.filter(car=>car.safety.hasV16Beacon === true);
    return Beacon;
}

console.log("Tienen faro V16: ", getCarsWithBeacon(tallerCoches));

//2. Retorna array con coches que tienen baliza V16 Y está homologada, útil para saber
//qué coches cumplen la normativa.

function getCarsWithApprovedBeacon(cars){

    const BeaconAproved = cars.filter(car=>(car.safety.hasV16Beacon && car.safety.v16Approved));
    return BeaconAproved ;
}

console.log("Tienen faro V16 HOMOLOGADOS: ", getCarsWithApprovedBeacon(tallerCoches));

//3. Recibe un mínimo de presión (ej: 2.0 bar). Retorna coches con AL MENOS UNA
//rueda por debajo del mínimo. Incluye información de qué ruedas están bajas
function getCarsWithLowPressure(cars, minPressure){

    return cars.map(car => {

            let lowTires = [];

            for (let tire in car.tires) {
                if (car.tires[tire] < minPressure) {
                    lowTires.push(tire);
                }
            }

            if (lowTires.length > 0) {
                return {
                    brand: car.brand,
                    lowTires: lowTires
                };
            }
        
        }).filter(car => car !== undefined);    //Dejamos solo los coches que tienen ruedas bajas
}

console.log("Presión menor a la que deberían en almenos una de sus ruedas: ",getCarsWithLowPressure(tallerCoches, 2.0));


//4. Busca un coche por matrícula. Genera un informe legible en texto. Incluye: datos
//básicos (matrícula, marca, Kms, propietario…), estado de seguridad, ruedas,
//historial de visitas al taller.

function  getCarReport(cars, licensePlate){

    const car = cars.find(car=> car.licensePlate === licensePlate);
    if(!car){
        return "No hemos encontrado coche con matrícula: ",licensePlate;
    }
    else{
        return`
        DATOS DEL COCHE: 
        -Marca: ${car.brand}
        -Model: ${car.model}
        -Kms:   ${car.kilometers}
        -Propietario: ${car.owner.name}`
    }
   
}

console.log(getCarReport(tallerCoches, "7584-CJEO"));