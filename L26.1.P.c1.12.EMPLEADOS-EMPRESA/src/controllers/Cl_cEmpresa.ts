// controllers/CL_cEmpresa.ts
import CL_mEmpresa from '../models/Cl_mEmpresa.js';
import CL_vEmpresa from '../views/Cl_vEmpresa.js';
import CL_cEmpleado from './Cl_cEmpleados.js';

export default class CL_cEmpresa {
    private modelo: CL_mEmpresa;
    private vista: CL_vEmpresa;

    constructor() {
        this.modelo = new CL_mEmpresa();
        this.vista = new CL_vEmpresa();
        this.iniciar();
    }

    iniciar(): void {
        // Mostrar la vista de empresa (puede estar vacía inicialmente)
        this.vista.mostrarResultados(0, 0); // Inicialmente sin empleados

        // Crear el primer controlador de empleado (se puede repetir)
        this.mostrarFormularioEmpleado();
    }

    private mostrarFormularioEmpleado(): void {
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

    private actualizarVista(): void {
        const hombres = this.modelo.cantHombres();
        const porcentaje = this.modelo.porcentajeMujeres();
        this.vista.mostrarResultados(hombres, porcentaje); 
    }
}