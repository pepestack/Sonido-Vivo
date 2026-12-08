export function formatoDinero(monto) {
  return `$${Number(monto).toLocaleString('es-CL')}`
}

// "Sebastian Navarro" -> "SN"
export function iniciales(nombre) {
  return nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((palabra) => palabra[0].toUpperCase())
    .join('')
}

// lista: las categorías actuales (del contexto)
export function nombreCategoria(valor, lista = []) {
  return lista.find((categoria) => categoria.valor === valor)?.texto ?? valor
}

// "Guitarras Acústicas" -> "guitarras-acusticas" (el valor que va en la URL /categoria/...)
export function generarValor(texto) {
  return String(texto ?? '')
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '') // quita tildes: "á" se separa en "a" + tilde y la tilde se borra
    .replace(/[^a-z0-9]+/g, '-')     // espacios y símbolos pasan a un guion
    .replace(/^-+|-+$/g, '')         // sin guiones al inicio ni al final
}

// 12 -> "#000012"
export function numeroPedido(id) {
  return `#${String(id).padStart(6, '0')}`
}

// "2026-10-05T15:20:00.000Z" -> "05-10-2026, 12:20" (hora local)
export function formatoFecha(iso) {
  return new Date(iso).toLocaleString('es-CL', { dateStyle: 'short', timeStyle: 'short' })
}

// "2026-12-08" -> "08-12-2026". Es un día sin hora: se arma desde el texto para que la zona horaria no lo corra
export function formatoDia(fecha) {
  const [anio, mes, dia] = String(fecha).split('-')
  return `${dia}-${mes}-${anio}`
}

export function nombreCompleto(usuario) {
  return `${usuario.nombre} ${usuario.apellido}`.trim()
}

// "12.345.678-k" -> "12345678K": solo dígitos y K, máximo 9 caracteres (lo que se envía al backend)
export function limpiarRut(valor) {
  return String(valor ?? '').replace(/[^0-9kK]/g, '').toUpperCase().slice(0, 9)
}

// "12345678K" -> "12.345.678-K": acepta el RUN con o sin puntos y guion
export function formatoRut(valor) {
  const limpio = limpiarRut(valor)
  if (limpio.length <= 1) return limpio
  const cuerpo = limpio.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${cuerpo}-${limpio.slice(-1)}`
}

// quita los espacios sobrantes de los campos de texto antes de guardar (registro y admin)
export function normalizarUsuario(valores) {
  return {
    ...valores,
    rut: valores.rut.trim(),
    nombre: valores.nombre.trim(),
    apellido: valores.apellido.trim(),
    correo: valores.correo.trim(),
    direccion: valores.direccion.trim(),
  }
}
