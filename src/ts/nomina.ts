import { Empleado } from './modelos/empleados'; 

function calcularISR(sueldoMensual: number): number {
  const sueldoAnual = sueldoMensual * 12;
  let isrAnual = 0;

  if (sueldoAnual > 867123.01) {
    isrAnual = 79776 + (sueldoAnual - 867123.01) * 0.25;
  } else if (sueldoAnual > 624329.01) {
    isrAnual = 31216 + (sueldoAnual - 624329.01) * 0.20;
  } else if (sueldoAnual > 416220.01) {
    isrAnual = (sueldoAnual - 416220.01) * 0.15;
  }

  return isrAnual / 12; 
}


function mostrarNomina(): void {
  const tabla = document.querySelector('#tabla-nomina tbody');
  if (!tabla) return;

  const empleados: Empleado[] = JSON.parse(localStorage.getItem('empleados') || '[]');
  tabla.innerHTML = '';

  empleados.forEach((empleado) => {
    const afp = empleado.sueldo * 0.0287;
    const sfs = empleado.sueldo * 0.0304;
    const isr = calcularISR(empleado.sueldo);
    const sueldoNeto = empleado.sueldo - afp - sfs - isr;

    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${empleado.nombre}</td>
      <td>${empleado.apellido}</td>
      <td>$${empleado.sueldo.toFixed(2)}</td>
      <td>$${afp.toFixed(2)}</td>
      <td>$${sfs.toFixed(2)}</td>
      <td>$${isr.toFixed(2)}</td>
      <td>$${sueldoNeto.toFixed(2)}</td>
    `;

    tabla.appendChild(tr);
  });
}

document.addEventListener('DOMContentLoaded', mostrarNomina);