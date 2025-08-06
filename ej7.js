let clientes = [// lista de clientes
    { nombre: "Ana", email: "ana@example.com", telefono: "123456789" },
    { nombre: "Luis", email: "luis@example.com", telefono: "987654321" },
    { nombre: "Carla", email: "carla@example.com", telefono: "456123789" }
];

class Factura {// clase factura
    constructor(idCliente, total) {
        this.idCliente = idCliente; // posición del cliente en el array
        this.total = total;
        this.estado = "pendiente"; // valor por defecto
    }

    cobrar() {
        this.estado = "pagada";
    }

    imprimir() {
        let cliente = clientes[this.idCliente];
        console.log("----- FACTURA -----");
        console.log("Cliente:", cliente.nombre);
        console.log("Email:", cliente.email);
        console.log("Teléfono:", cliente.telefono);
        console.log("Total:", this.total);
        console.log("Estado:", this.estado);
        console.log("-------------------");
    }
}


let factura1 = new Factura(1, 500); // crear una factura para el segundo cliente (Luis)

factura1.imprimir(); // imprimir antes de cobrar

factura1.cobrar(); // marcar como pagada

factura1.imprimir(); // imprimir después de cobrar
