function calcularISR(sueldoMensual) {
    const sueldoAnual = sueldoMensual * 12;
    let isrAnual = 0;
    if (sueldoAnual > 867123.01)
        isrAnual = 79776 + (sueldoAnual - 867123.01) * 0.25;
    else if (sueldoAnual > 624329.01)
        isrAnual = 31216 + (sueldoAnual - 624329.01) * 0.20;
    else if (sueldoAnual > 416220.01)
        isrAnual = (sueldoAnual - 416220.01) * 0.15;
    return isrAnual / 12;
}
function mostrarNomina(mes) {
    const tabla = document.querySelector("#tabla-nomina tbody");
    const nominas = JSON.parse(localStorage.getItem("nominas") || "[]");
    const nominasMes = nominas.filter(n => n.mes === mes);
    tabla.innerHTML = "";
    if (nominasMes.length === 0) {
        alert(`No hay nómina registrada para el mes ${mes}.`);
        return;
    }
    nominasMes.forEach(n => {
        const extra = n.extraordinario || 0;
        const sueldoFinal = n.sueldoNeto + extra;
        const tr = document.createElement("tr");
        tr.innerHTML = `
      <td>${n.nombre}</td>
      <td>${n.apellido}</td>
      <td>$${n.sueldo.toFixed(2)}</td>
      <td>$${n.afp.toFixed(2)}</td>
      <td>$${n.sfs.toFixed(2)}</td>
      <td>$${n.isr.toFixed(2)}</td>
      <td>$${n.sueldoNeto.toFixed(2)}</td>
      <td class="${extra > 0 ? 'extraordinario' : ''}">$${extra.toFixed(2)}</td>
      <td>$${sueldoFinal.toFixed(2)}</td>
    `;
        tabla.appendChild(tr);
    });
}
function mostrarEmpleados() {
    const lista = document.querySelector("#lista-empleados");
    const empleados = JSON.parse(localStorage.getItem("empleados") || "[]");
    lista.innerHTML = "";
    empleados.forEach((emp, index) => {
        const div = document.createElement("div");
        div.innerHTML = `
      <input type="checkbox" id="emp-${index}" data-index="${index}" />
      <label for="emp-${index}">${emp.nombre} ${emp.apellido}</label>
    `;
        lista.appendChild(div);
    });
}
function generarNomina(mes) {
    const empleados = JSON.parse(localStorage.getItem("empleados") || "[]");
    let nominas = JSON.parse(localStorage.getItem("nominas") || "[]");
    empleados.forEach(emp => {
        const afp = emp.sueldo * 0.0287;
        const sfs = emp.sueldo * 0.0304;
        const isr = calcularISR(emp.sueldo);
        const sueldoNeto = emp.sueldo - afp - sfs - isr;
        nominas.push({
            nombre: emp.nombre,
            apellido: emp.apellido,
            mes,
            sueldo: emp.sueldo,
            afp,
            sfs,
            isr,
            sueldoNeto
        });
    });
    localStorage.setItem("nominas", JSON.stringify(nominas));
    mostrarNomina(mes);
}
function generarNominaExtraordinaria() {
    const checkboxes = document.querySelectorAll("#lista-empleados input[type=checkbox]");
    const mes = document.querySelector("#filtro-mes").value;
    const monto = parseFloat(document.querySelector("#monto-extra").value);
    if (!mes)
        return alert("Selecciona un mes.");
    if (isNaN(monto) || monto <= 0)
        return alert("Ingresa un monto válido.");
    let empleados = JSON.parse(localStorage.getItem("empleados") || "[]");
    let nominas = JSON.parse(localStorage.getItem("nominas") || "[]");
    const seleccionados = Array.from(checkboxes)
        .filter(cb => cb.checked)
        .map(cb => empleados[parseInt(cb.dataset.index)]);
    if (seleccionados.length === 0)
        return alert("Selecciona al menos un empleado.");
    seleccionados.forEach(emp => {
        const afp = emp.sueldo * 0.0287;
        const sfs = emp.sueldo * 0.0304;
        const isr = calcularISR(emp.sueldo);
        const sueldoNeto = emp.sueldo - afp - sfs - isr;
        nominas.push({
            nombre: emp.nombre,
            apellido: emp.apellido,
            mes,
            sueldo: emp.sueldo,
            afp,
            sfs,
            isr,
            sueldoNeto,
            extraordinario: monto
        });
    });
    localStorage.setItem("nominas", JSON.stringify(nominas));
    mostrarNomina(mes);
    alert("Nómina extraordinaria generada correctamente.");
}
function exportarNominaExcel(mes) {
    const nominas = JSON.parse(localStorage.getItem("nominas") || "[]");
    const nominasMes = nominas.filter(n => n.mes === mes);
    if (nominasMes.length === 0) {
        alert(`No hay nómina registrada para el mes ${mes}.`);
        return;
    }
    const header = ["Nombre", "Apellido", "Sueldo Bruto", "AFP", "SFS", "ISR", "Sueldo Neto", "Extraordinario", "Total a Pagar"];
    const data = nominasMes.map(n => [
        n.nombre,
        n.apellido,
        n.sueldo,
        n.afp,
        n.sfs,
        n.isr,
        n.sueldoNeto,
        n.extraordinario || 0,
        n.sueldoNeto + (n.extraordinario || 0)
    ]);
    const worksheet = XLSX.utils.aoa_to_sheet([header, ...data]);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, `Nomina-${mes}`);
    XLSX.writeFile(workbook, `Nomina-${mes}.xlsx`);
}
// EVENTOS 
document.addEventListener("DOMContentLoaded", () => {
    mostrarEmpleados();
    const btnGenerar = document.querySelector("#btn-generar");
    const btnFiltrar = document.querySelector("#btn-filtrar");
    const btnExportar = document.querySelector("#btn-exportar");
    const btnExtra = document.querySelector("#btn-nomina-extra");
    const btnIniciarExtra = document.querySelector("#btn-iniciar-extra");
    const btnCancelarExtra = document.querySelector("#btn-cancelar-extra");
    const filtroMes = document.querySelector("#filtro-mes");
    const contenidoPrincipal = document.querySelector("#contenido-principal");
    const controlesPrincipal = document.querySelector("#controles-principal");
    const nominaExtraDiv = document.querySelector("#nomina-extra");
    btnGenerar.addEventListener("click", () => {
        const mes = filtroMes.value;
        if (!mes)
            return alert("Selecciona un mes para generar la nómina");
        generarNomina(mes);
    });
    btnFiltrar.addEventListener("click", () => {
        const mes = filtroMes.value;
        if (!mes)
            return alert("Selecciona un mes para filtrar");
        mostrarNomina(mes);
    });
    btnExportar.addEventListener("click", () => {
        const mes = filtroMes.value;
        if (!mes)
            return alert("Selecciona un mes para exportar");
        exportarNominaExcel(mes);
    });
    btnIniciarExtra.addEventListener("click", () => {
        contenidoPrincipal.classList.add("oculto");
        controlesPrincipal.classList.add("oculto");
        nominaExtraDiv.classList.remove("oculto");
        mostrarEmpleados();
    });
    btnCancelarExtra.addEventListener("click", () => {
        contenidoPrincipal.classList.remove("oculto");
        controlesPrincipal.classList.remove("oculto");
        nominaExtraDiv.classList.add("oculto");
    });
    btnExtra.addEventListener("click", generarNominaExtraordinaria);
});
export {};
