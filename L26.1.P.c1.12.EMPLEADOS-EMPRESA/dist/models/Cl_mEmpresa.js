import Cl_mEmpleados from "./Cl_mEmpleados.js";

export default class Cl_mEmpresa {
    constructor() {
        this.contHombres = 0;
        this.contMujeres = 0;
        this.totalEmpleados = 0;
    }
    procesarEmpleado(empleado) {
        const sexo = empleado.sexo.trim().toLowerCase();
        if (sexo === "m") {
            this.contHombres++;
        }
        else if (sexo === "f") {
            this.contMujeres++;
        }
        this.totalEmpleados++;
     }

     cantHombres() {
        return this.contHombres;
    }
    porcentajeMujeres() {
        if (this.totalEmpleados === 0) {
            return 0; // Evitar división por cero
        }
        return (this.contMujeres * 100) / this.totalEmpleados;
     }
     
}
