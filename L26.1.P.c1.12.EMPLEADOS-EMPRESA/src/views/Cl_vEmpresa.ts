// views/CL_vEmpresa.ts
export default class CL_vEmpresa {
    private salida: HTMLElement;

    constructor() {
        // Crear un div para los resultados
        this.salida = document.createElement('div');
        this.salida.id = 'resultados';
        document.body.appendChild(this.salida);
    }

    mostrarResultados(hombres: number, porcentaje: number): void {
        this.salida.innerHTML = `
            <h2>Resultados de la Empresa</h2>
            <p>Cantidad de hombres: ${hombres}</p>
            <p>Porcentaje de mujeres: ${porcentaje.toFixed(2)}%</p>
            
        `;
    }
}