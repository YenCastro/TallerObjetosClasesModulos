class Usuario {
    constructor(nombre, email, rol = "cliente") {
        this.nombre = nombre;
        this.email = email;
        this.rol = rol;
        this.activo = true;
    }
    saludo() {
        return `Bienvenido ${this.nombre} actualmente tu rol es ${this.rol}`;
    }
    desactivar() {
        this.activo = false;
        return `El usuario ${this.nombre} ha sido desactivado con éxito.`;
    }
    resumen() {
        let estadoCuenta;
        if (this.activo === true) {
            estadoCuenta = "activa";
        } else {
            estadoCuenta = "inactiva";
        }
        return `El usuario ${this.nombre} con email ${this.email} y con rol ${this.rol}, tiene la cuenta actualmente ${estadoCuenta}.`;
    }
}
/*
// Pruebas primera parte
const usuario1 = new Usuario("Pepita", "pepita@gmail.com", "vendedora")
const usuario2 = new Usuario("Pepe", "pepe@gmail.com", "Asistente")

console.log(usuario1.saludo());
console.log(usuario2.resumen());*/

class UsuarioVIP extends Usuario {
    constructor(nombre, email, membresia) {
        super(nombre, email, "Cliente VIP");
        this.membresia = membresia;
    }
    saludo() {
        return `Bienvenido ${this.nombre} actualmente tu rol es ${this.rol} y cuentas con membresia ${this.membresia}`;
    }
    beneficios() {
        // Evaluamos el tipo de membresía para dar beneficios personalizados
        if (this.membresia === "Platinum") {
            return "Beneficios Platinum: Envío gratis en todas tus compras, soporte 24/7 y acceso a eventos exclusivos.";
        } else if (this.membresia === "Gold") {
            return "Beneficios Gold: Envío gratis en compras mayores a $50 y un 15% de descuento en toda la tienda.";
        } else {
            return "Beneficios VIP: Acceso a promociones de temporada, envíos gratis y soporte preferencial.";
        }
    }
}
/*
// Pruebas segunda parte
const usuarioBase = new Usuario("Alejandro Paéz", "alejo@gmail.com")
const usuarioVip = new Usuario("Liliana Rodriguez", "rodriguez@gmail.com", "Gold")
// Saludo
console.log("Usuario Base:", usuarioVip.saludo());
// Herencia resumen
console.log(usuarioVip.resumen());
// Herencia desactivar
console.log(usuarioVip.desactivar());
// Verificar actualización en resumen
console.log(usuarioVip.resumen()); */

// Al final de usuario.js (después de definir las clases)
export { Usuario, UsuarioVIP };