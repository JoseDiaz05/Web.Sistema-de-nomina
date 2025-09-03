import { Empleado } from './modelos/empleados'; 


function mostrarEmpleados(): void {
  const tabla = document.querySelector('#tabla-empleados tbody');
  if (!tabla) return;

  const empleados: Empleado[] = JSON.parse(localStorage.getItem('empleados') || '[]');
  tabla.innerHTML = ''; 
  
  empleados.forEach((empleado, index) => {
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${empleado.nombre}</td>
      <td>${empleado.apellido}</td>
      <td>${empleado.posicion}</td>
      <td>${empleado.genero}</td>
      <td>$${empleado.sueldo.toFixed(2)}</td>
      <td>
        <button class="editar-btn" data-index="${index}">Editar</button>
        <button class="eliminar-btn" data-index="${index}">Eliminar</button>
      </td>
    `;

    tabla.appendChild(tr);
  });

  // eventos para eliminar
  document.querySelectorAll('.eliminar-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.target as HTMLButtonElement;
      const idx = Number(target.dataset.index);
      eliminarEmpleado(idx);
    });
  });

  // eventos para editar
  document.querySelectorAll('.editar-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const target = e.target as HTMLButtonElement;
      const idx = Number(target.dataset.index);
      activarEdicion(idx);
    });
  });
}

function eliminarEmpleado(index: number): void {
  const empleados: Empleado[] = JSON.parse(localStorage.getItem('empleados') || '[]');
  empleados.splice(index, 1);
  localStorage.setItem('empleados', JSON.stringify(empleados));
  mostrarEmpleados();
}

function activarEdicion(index: number): void {
  const empleados: Empleado[] = JSON.parse(localStorage.getItem('empleados') || '[]');
  const empleado = empleados[index];

  const fila = document.querySelectorAll<HTMLTableRowElement>('#tabla-empleados tbody tr')[index];
  fila.innerHTML = `
    <td><input type="text" id="edit-nombre" value="${empleado.nombre}"></td>
    <td><input type="text" id="edit-apellido" value="${empleado.apellido}"></td>
    <td><input type="text" id="edit-posicion" value="${empleado.posicion}"></td>
    <td><input type="text" id="edit-genero" value="${empleado.genero}"></td>
    <td><input type="number" id="edit-sueldo" value="${empleado.sueldo}"></td>
    <td>
      <button class="guardar-btn" data-index="${index}">Guardar</button>
      <button class="cancelar-btn" data-index="${index}">Cancelar</button>
    </td>
  `;

  // botón guardar
  fila.querySelector('.guardar-btn')!.addEventListener('click', () => {
    const nuevosDatos: Empleado = {
      nombre: (fila.querySelector('#edit-nombre') as HTMLInputElement).value,
      apellido: (fila.querySelector('#edit-apellido') as HTMLInputElement).value,
      posicion: (fila.querySelector('#edit-posicion') as HTMLInputElement).value,
      genero: (fila.querySelector('#edit-genero') as HTMLInputElement).value,
      sueldo: parseFloat((fila.querySelector('#edit-sueldo') as HTMLInputElement).value),
    };

    empleados[index] = nuevosDatos;
    localStorage.setItem('empleados', JSON.stringify(empleados));
    mostrarEmpleados();
  });

  // botón cancelar → recargar la tabla
  fila.querySelector('.cancelar-btn')!.addEventListener('click', () => {
    mostrarEmpleados();
  });
}

document.addEventListener('DOMContentLoaded', mostrarEmpleados);
