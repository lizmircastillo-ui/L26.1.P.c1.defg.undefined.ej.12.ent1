import Cl_mEmpleados from "./Cl_mEmpleados";

export default class Cl_mEmpresa {
    private  contHombres: number = 0;
    private  contMujeres: number = 0;
    private totalEmpleados: number = 0;
   
    


    procesarEmpleado(empleado: Cl_mEmpleados): void {
        const sexo = empleado.sexo.trim().toLowerCase();
        if (sexo === "m") {
            this.contHombres++;
        } else if (sexo === "f") {
            this.contMujeres++;
        }
        
     }

     cantHombres(): number {
        return this.contHombres;
     }

     porcentajeMujeres(): number {
        if (this.totalEmpleados === 0) {
            return 0; // Evitar división por cero
        }
        return (this.contMujeres * 100) / this.totalEmpleados;
     }

     
}

