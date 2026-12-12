// Inventario del Mercader de Incordia
// Cada producto controla sus propias existencias.
class Producto {
    constructor(id, nombre, precio, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.stock = stock;
    }

    vender(cantidad) {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            return "Ingresá una cantidad entera mayor que cero.";
        }
        if (cantidad > this.stock) {
            return `Stock insuficiente. Unidades disponibles: ${this.stock}.`;
        }

        this.stock -= cantidad;
        const total = this.precio * cantidad;
        return `Venta de ${this.nombre} (x${cantidad}) por ${total} de oro. Stock restante: ${this.stock}.`;
    }

    describir() {
        return `${this.id}. ${this.nombre} | Precio: ${this.precio} de oro | Stock: ${this.stock}`;
    }
}

// Los cinco artículos de la entrega anterior ahora tienen precio y stock.
const pocionVida = new Producto(1, "poción de vida", 50, 10);
const mapaReino = new Producto(2, "mapa del reino", 120, 3);
const amuletoLunar = new Producto(3, "amuleto lunar", 300, 2);
const cristalLuna = new Producto(4, "cristal de luna", 180, 5);
const pergaminoAntiguo = new Producto(5, "pergamino antiguo", 75, 8);

const inventarioMercader = [pocionVida, mapaReino, amuletoLunar, cristalLuna, pergaminoAntiguo];

// Generamos el listado para el menú y el reporte de cierre.
function listarInventario(lista) {
    let reporte = "Inventario del Mercader de Incordia\n";
    for (const producto of lista) {
        reporte += producto.describir() + "\n";
    }
    return reporte;
}

// El mercader puede buscar por número o por nombre.
function buscarProducto(lista, consulta) {
    const texto = consulta.trim().toLowerCase();
    for (const producto of lista) {
        if (texto === String(producto.id) || texto === producto.nombre) {
            return producto;
        }
    }
    return null;
}

// Cada venta modifica la misma instancia que está en el inventario.
function atenderMercado(lista) {
    while (true) {
        const consulta = prompt(listarInventario(lista) +
            "\nIngresá el número o nombre del producto a vender. Cancelá para cerrar el mercado.");
        if (consulta === null || consulta.trim() === "") break;

        const producto = buscarProducto(lista, consulta);
        if (producto === null) {
            alert("No encontramos ese producto. Revisá el listado.");
            continue;
        }

        const entrada = prompt(producto.describir() + "\n¿Cuántas unidades querés vender?");
        if (entrada === null) continue;

        const resultado = producto.vender(Number(entrada));
        console.log(resultado);
        alert(resultado);
    }
}

// Al cerrar, comparamos las existencias finales con las iniciales.
console.log("Apertura", listarInventario(inventarioMercader));
atenderMercado(inventarioMercader);
const reporteFinal = listarInventario(inventarioMercader);
console.log("Cierre", reporteFinal);
alert("Mercado cerrado.\n" + reporteFinal);
