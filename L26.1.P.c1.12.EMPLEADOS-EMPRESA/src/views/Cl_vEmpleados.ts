// views/CL_vEmpleado.ts
export default class CL_vEmpleados {
    private contenedor: HTMLElement;
    public nombreInput: HTMLInputElement;
    public sexoSelect: HTMLSelectElement;
    public btAceptar: HTMLButtonElement;
    public btCancelar: HTMLButtonElement;

    constructor() {
        // Crear el formulario en memoria (luego se agrega al DOM)
        this.contenedor = document.createElement('div');
        this.contenedor.innerHTML = `
            <h3>Registrar Empleado</h3>
            <label>Nombre: <input type="text" id="nombreInput"></label><br>
            <label>Sexo: 
                <select id="sexoSelect">
                    <option value="M">Masculino</option>
                    <option value="F">Femenino</option>
                </select>
            </label><br>
            <button id="btAceptar">Aceptar</button>
            <button id="btCancelar">Cancelar</button>
        `;
        this.nombreInput = this.contenedor.querySelector('#nombreInput')!;
        this.sexoSelect = this.contenedor.querySelector('#sexoSelect')!;
        this.btAceptar = this.contenedor.querySelector('#btAceptar')!;
        this.btCancelar = this.contenedor.querySelector('#btCancelar')!;
    }

    mostrar(): void {
        document.body.appendChild(this.contenedor);
    }

    ocultar(): void {
        this.contenedor.remove();
    }

    get nombre(): string {
        return this.nombreInput.value;
    }

    get sexo(): string {
        return this.sexoSelect.value;
    }
}