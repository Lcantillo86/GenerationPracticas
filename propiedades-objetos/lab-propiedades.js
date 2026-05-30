//Crear objeto manualmente

let televisor = {
    marca: "kalley", 
    color: "gris",
    tipoPantalla: "plasma",
    canal: 1,
    cambiarCanal: function(){
        this.canal = this.canal + 1
        return this.canal
    }
}

    console.log(televisor.cambiarCanal());

    let celular = {
        marca: "samsung",
        sistemaOperativo: "android",
        almacenamiento: "16 gb",
        llamar: function(){
            console.log("llamando");
        }
    }

    console.log(celular.marca);
   celular.llamar();


//Crear un objeto usando un molde (funcion constructora)

function Celular(pr1,pr2,pr3){
    this.marca = pr1;
    this.sistemaOperativo = pr2;
    this.almacenamiento = pr3; 
    this.llamar = function(){
        console.log("llamando");

    }
}

let celular1 = new Celular("motorola","ios","32gb");
console.log(celular1);
celular1.llamar();


//tarea: crear los siguientes objetos: carro, moto, computador, perro. Cada objeto debe tener minimo 3 propiedades y 2 metodos y deben ser creados por medio de un molde 






function Libro(titulo, autor) {
//     this.titulo = titulo;
//     this.autor = autor;
//     this.prestado = false;
 
//     this.prestar = function() {
//         if (this.prestado === false) {
//             this.prestado = true;
//             console.log(`El libro "${this.titulo}" ha sido prestado correctamente.`);
//         } else {
//             console.log(`Error: el libro "${this.titulo}" ya está prestado.`);
//         }
//     };
// }
 
// let libroUno = new Libro("Cien años de soledad", "Gabriel García Márquez");
 
// console.log(libroUno);
 
// libroUno.prestar();
// libroUno.prestar();
 
}


