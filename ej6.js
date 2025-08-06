class ficha {
    constructor(nombre){
        this.nombre = nombre ;
        this.sesiones = [] ; //kilometros recorridos en cada sesion
        this.numsesiones = 0; //numero de sesiones anotada
    }
    
    anotar(kilometros){ //anota los kilometros
        this.sesiones.push(kilometros);
        this.numsesiones++;
    }

    media(){ //calcula la media de kilometros recorridos
        let total = 0;
        for (let sesion = 0; sesion < this.sesiones.length; sesion++) {
        total += this.sesiones[sesion];
         }
        let promedio = total / this.numsesiones;
        return promedio;
    }

}

let ficha1 = new ficha("Juan");
ficha1.anotar(5);
ficha1.anotar(10);
ficha1.anotar(7);
console.log(ficha1.media());
