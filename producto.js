
class Producto {
    constructor(nombre, precio, categoria) {
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
    }
    calcularTotal() {
        return this.precio * 1.19;
    }
    aplicarDescuento(porcentaje) {
        const cantidadADescontar = this.precio * (porcentaje / 100);
        return this.precio - cantidadADescontar;
    }
    resumen() {
        return `Producto: ${this.nombre} | Categoría: ${this.categoria} | Precio Base: $${this.precio}`;
    }
    tarjeta() {
        // Redondeamos a 2 decimales para la presentación en tienda
        const precioConIva = this.calcularTotal().toFixed(2);
        return `${this.nombre} (${this.categoria}) - Precio Final: $${precioConIva}`;
    }
}
/*
// Pruebas primera parte
const producto1 = new Producto("Camiseta", 90000, "Ropa")
const producto2 = new Producto("Collar", 47000, "Joyería")

console.log(producto1.resumen());
console.log("Precio con IVA:", producto1.calcularTotal());
console.log(producto1.tarjeta());
console.log("Precio con 15% de descuento:", producto1.aplicarDescuento(15));
console.log("Verificar precio original:", producto1.precio);
*/

export { Producto };
