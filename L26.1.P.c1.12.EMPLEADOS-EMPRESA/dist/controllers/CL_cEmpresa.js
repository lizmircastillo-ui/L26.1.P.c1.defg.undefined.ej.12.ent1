import CL_mEmpresa from "../models/Cl_mEmpresa.js";
import CL_vEmpresa from "../views/Cl_vEmpresa.js";
import CL_cEmpleado from "./CL_cEmpleados.js";
export default class CL_cEmpresa {
    constructor() {
        this.modelo = new CL_mEmpresa();
        this.vista = new CL_vEmpresa();
        this.iniciar();
    }
    iniciar() {
        // Mostrar la vista de empresa (puede estar vacía inicialmente)
        this.vista.mostrarResultados(0, 0);
        // Crear el primer controlador de empleado (se puede repetir)
        this.mostrarFormularioEmpleado();
    }
    mostrarFormularioEmpleado() {
        // Instanciar el controlador de empleado con un callback
        new CL_cEmpleado({
            callback: (empleado) => {
                if (empleado) {
                    this.modelo.procesarEmpleado(empleado);
                    this.actualizarVista();
                }
                // Preguntar si desea agregar otro
                if (confirm('¿Desea agregar otro empleado?')) {
                    this.mostrarFormularioEmpleado();
                }
            }
        });
    }
    actualizarVista() {
        const hombres = this.modelo.cantHombres();
        const porcentaje = this.modelo.porcentajeMujeres();
        this.vista.mostrarResultados(hombres, porcentaje);
    }
}
