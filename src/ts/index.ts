import { Empleado } from './modelos/empleados'; 

const form = document.getElementById('empleadoForm') as HTMLFormElement;

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombreInput = document.getElementById('nombre') as HTMLInputElement;
  const apellidoInput = document.getElementById('apellido') as HTMLInputElement;
  const posicionInput = document.getElementById('posicion') as HTMLInputElement;
  const sueldoInput = document.getElementById('sueldo') as HTMLInputElement;
  const generoSelect = document.getElementById('genero') as HTMLSelectElement;

  const empleado: Empleado = {
    nombre: nombreInput.value.trim(),
    apellido: apellidoInput.value.trim(),
    posicion: posicionInput.value.trim(),
    sueldo: parseFloat(sueldoInput.value),
    genero: generoSelect.value
  };

  const empleadosGuardados: Empleado[] = JSON.parse(localStorage.getItem('empleados') || '[]');
  empleadosGuardados.push(empleado);
  localStorage.setItem('empleados', JSON.stringify(empleadosGuardados));

  alert('Empleado guardado con éxito.');
  form.reset();
});