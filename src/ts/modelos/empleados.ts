export interface Empleado {
  nombre: string;
  apellido: string;
  posicion: string;
  sueldo: number;
  genero: string;
}

export interface NominaEmpleado {
  nombre: string;
  apellido: string;
  mes: string; // formato: "2025-09"
  sueldo: number;
  afp: number;
  sfs: number;
  isr: number;
  sueldoNeto: number;
  extraordinario?: number; // opcional
}