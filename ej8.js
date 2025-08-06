class Proveedor {
    constructor(nombre, email, telefono) {
        this.nombre = nombre; 
        this.email = email; 
        this.telefono = telefono; 
    }
}

class Articulo {
    constructor(nombre, proveedor, precio) {
        this.nombre = nombre; // nombre del artículo
        this.proveedor = proveedor; // objeto proveedor asociado al artículo
        this.precio = precio; 
    }

    telefono() {
        return {
            nombre: this.proveedor.nombre, // nombre del proveedor del artículo
            telefono: this.proveedor.telefono // telefono del proveedor del artículo
        };
    }
}

let proveedor1 = new Proveedor("proveedor sa", "contacto@proveedor.com", "123456789");  // crea instancia de proveedor

let articulo1 = new Articulo("lapicera", proveedor1, 50);  // crea instancia de artículo con proveedor

console.log(articulo1.telefono());  // muestra nombre y teléfono del proveedor del artículo
