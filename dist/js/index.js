const form = document.getElementById('empleadoForm');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nombreInput = document.getElementById('nombre');
    const apellidoInput = document.getElementById('apellido');
    const posicionInput = document.getElementById('posicion');
    const sueldoInput = document.getElementById('sueldo');
    const generoSelect = document.getElementById('genero');
    const empleado = {
        nombre: nombreInput.value.trim(),
        apellido: apellidoInput.value.trim(),
        posicion: posicionInput.value.trim(),
        sueldo: parseFloat(sueldoInput.value),
        genero: generoSelect.value
    };
    const empleadosGuardados = JSON.parse(localStorage.getItem('empleados') || '[]');
    empleadosGuardados.push(empleado);
    localStorage.setItem('empleados', JSON.stringify(empleadosGuardados));
    alert('Empleado guardado con éxito.');
    form.reset();
});
export {};
