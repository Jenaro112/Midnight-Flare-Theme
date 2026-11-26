import fs from "fs";

// * Configuración global: cambiar con cuidado
const MAX_RETRIES = 5;
let currentAttempt = 0;

/**
 * Calculates the total sum.
 * @param {number} a
 * @param {number} b
 * @returns {number | string}
 */
function calculateSum(a, b) {
    const result = a + b;
    // ? ¿Debería tirar un error en vez de devolver un string?
    if (result > 10) {
        return "Too big!";
    }
    return result;
}

class UserProfile {
    constructor(name) {
        this.name = name;
        this.isActive = true;
        // TODO: cargar el avatar del usuario y guardarlo en caché
    }

    printGreeting() {
        // ! No loguear datos personales en producción
        console.log(`Hello, ${this.name}!`);
        // // console.log("debug", this);
    }
}

// NOTE: export default para mantener compatibilidad con el bundle viejo
export default calculateSum;
