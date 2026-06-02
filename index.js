import { Usuario, UsuarioVIP } from "./usuario.js";
import { Producto } from "./producto.js";

// Creación de usuarios
const usuario1 = new Usuario("Pepita", "pepita@gmail.com", "Clíente")
const usuario2 = new Usuario("Pepe", "pepe@gmail.com", "Administrador")
const usuario3 = new Usuario("Sergio", "segio@gmail.com", "UsuarioVIP")

// Creación productos (2 físicos y 2 digitales)
const proFisico1 = new Producto("Mouse HyperX", 390000, "Tecnología");
const proFisico2 = new Producto("Escritorio", 250000, "Muebles");

const proDigital1 = new Producto("Antivirus Premium (Licencia Anual)", 30000, "Software");
const proDigital2 = new Producto("Curso de JavaScript (Licencia Vitalicia)", 60800, "Educación");

// Desactivar usuario y validar resumen
console.log("Usuario Base:", usuario2.saludo());
// Herencia resumen
console.log(usuario2.resumen());
// Herencia desactivar
console.log(usuario2.desactivar());
// Verificar actualización en resumen
console.log(usuario2.resumen());

// Validar descuento
const precioConDescuento = proFisico2.aplicarDescuento(20);
console.log(`Producto: ${proFisico2.nombre}`);
console.log(`Precio original base: $${proFisico2.precio}`);
console.log(`Precio con 20% de descuento aplicado: $${precioConDescuento}`);

// 5. Imprimir la tarjeta() de todos los productos
const inventario = [proFisico1, proFisico2, proDigital1, proDigital2];

for (let i = 0; i < inventario.length; i++) {
    console.log(inventario[i].tarjeta());
}

// Imprimir resumen de todos los usuarios
const listaUsuarios = [usuario1, usuario2, usuario3];

for (let i = 0; i < listaUsuarios.length; i++) {
    console.log(listaUsuarios[i].resumen());
}