const Materia = require('./materia');
const Nota = require('./nota');
const Alumno = require('./alumno');

console.log("--- INICIANDO SISTEMA DE BOLETÍN VIRTUAL --- \n");

const matematica = new Materia("Matemática I", "Prof. Gómez");
const programacion = new Materia("Programación", "Prof. Silvana");
const proyecto = new Materia("Evaluación de proyecto", "Prof. Silvana");

const alumnoPepe = new Alumno("Pepe", "L-45892");
const alumnoPepa = new Alumno("Ana", "L-45893");


const notaPepa1 = new Nota(9, 1, programacion);
const notaPepa2 = new Nota(9, 1, matematica);
const notaPepa3 = new Nota(10, 1, proyecto);
const notaPepa4 = new Nota(10, 1, assignment = matematica);

const notaPepe1 = new Nota(10, 1, programacion); 
const notaPepe2 = new Nota(8, 1, proyecto);
const notaPepe3 = new Nota(7, 1, matematica);
const notaPepe4 = new Nota(5, 1, programacion);



alumnoPepa.agregarNota(notaPepa1);
alumnoPepa.agregarNota(notaPepa2);
alumnoPepa.agregarNota(notaPepa3);
alumnoPepa.agregarNota(notaPepa4);


alumnoPepe.agregarNota(notaPepe1); 
alumnoPepe.agregarNota(notaPepe2);
alumnoPepe.agregarNota(notaPepe3);
alumnoPepe.agregarNota(notaPepe4);


// BOLETÍN DE ANA
console.log(`Alumno: ${alumnoAna.nombre} (Legajo: ${alumnoAna.legajo})`);
console.log(`Promedio General: ${alumnoAna.calcularPromedio()}`);
console.log("\nDetalle del boletín:");
alumnoAna.notas.forEach(n => {
  console.log(`- Nota: ${n.valor} | Trimestre: ${n.trimestre} | Materia: ${n.materia.nombre} (${n.materia.profesor})`);
});

console.log("\n--------------------------------------------------\n"); 

// --- BOLETÍN DE PEPE ---
console.log(`Alumno: ${alumnoPepe.nombre} (Legajo: ${alumnoPepe.legajo})`);
console.log(`Promedio General: ${alumnoPepe.calcularPromedio()}`);
console.log("\nDetalle del boletín:");
alumnoPepe.notas.forEach(n => {
  console.log(`- Nota: ${n.valor} | Trimestre: ${n.trimestre} | Materia: ${n.materia.nombre} (${n.materia.profesor})`);
});