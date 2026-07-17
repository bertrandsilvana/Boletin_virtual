class Alumno {
  constructor(nombre, legajo) {
    this.nombre = nombre;
    this.legajo = legajo;
    this.notas = [];
  }

  agregarNota(nota) {
    this.notas.push(nota);
  }

  calcularPromedio() {
    if (this.notas.length === 0) return 0;
    
    let sumaTotal = 0;
    for (let i = 0; i < this.notas.length; i++) { // <-- ¡Acá estaba el error, ya le agregué la 'i'!
      sumaTotal += this.notas[i].valor;
    }
    
    return (sumaTotal / this.notas.length).toFixed(2);
  }
}

module.exports = Alumno;