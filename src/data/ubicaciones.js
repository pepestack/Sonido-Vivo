// Comunas disponibles por región, de norte a sur: despachamos a todo Chile.
// Se listan las comunas principales de cada región. Los nombres de región se guardan tal cual
// en los usuarios y pedidos, así que 'Región de Valparaíso', 'Región Metropolitana' y
// 'Región del Biobío' no se deben renombrar (los registros anteriores los usan).
export const ubicaciones = {
  'Región de Arica y Parinacota': ['Arica', 'Putre'],
  'Región de Tarapacá': ['Iquique', 'Alto Hospicio', 'Pozo Almonte'],
  'Región de Antofagasta': ['Antofagasta', 'Calama', 'Tocopilla', 'Mejillones', 'San Pedro de Atacama'],
  'Región de Atacama': ['Copiapó', 'Vallenar', 'Caldera', 'Chañaral'],
  'Región de Coquimbo': ['La Serena', 'Coquimbo', 'Ovalle', 'Illapel', 'Vicuña'],
  'Región de Valparaíso': [
    'Valparaíso', 'Viña del Mar', 'Quilpué', 'Villa Alemana', 'Concón', 'San Antonio',
    'Quillota', 'Los Andes', 'San Felipe', 'La Calera',
  ],
  'Región Metropolitana': [
    'Santiago', 'San Bernardo', 'Puente Alto', 'Maipú', 'Providencia', 'Las Condes', 'Ñuñoa',
    'La Florida', 'Peñalolén', 'Vitacura', 'Pudahuel', 'Quilicura', 'Estación Central', 'Melipilla',
  ],
  "Región del Libertador General Bernardo O'Higgins": ['Rancagua', 'San Fernando', 'Rengo', 'Machalí', 'Pichilemu'],
  'Región del Maule': ['Talca', 'Curicó', 'Linares', 'Constitución', 'Cauquenes'],
  'Región de Ñuble': ['Chillán', 'Chillán Viejo', 'San Carlos', 'Bulnes'],
  'Región del Biobío': [
    'Concepción', 'Talcahuano', 'Chiguayante', 'San Pedro de la Paz', 'Los Ángeles', 'Coronel', 'Hualpén',
  ],
  'Región de La Araucanía': ['Temuco', 'Padre Las Casas', 'Villarrica', 'Pucón', 'Angol'],
  'Región de Los Ríos': ['Valdivia', 'La Unión', 'Río Bueno', 'Panguipulli'],
  'Región de Los Lagos': ['Puerto Montt', 'Osorno', 'Puerto Varas', 'Castro', 'Ancud'],
  'Región de Aysén del General Carlos Ibáñez del Campo': ['Coyhaique', 'Puerto Aysén', 'Chile Chico'],
  'Región de Magallanes y de la Antártica Chilena': ['Punta Arenas', 'Puerto Natales', 'Porvenir'],
}

// Opciones { valor, texto } para el Selector de región
export const regiones = Object.keys(ubicaciones).map((region) => ({ valor: region, texto: region }))

// Opciones para el Selector de comuna; sin región elegida no hay comunas
export function comunasDe(region) {
  return (ubicaciones[region] ?? []).map((comuna) => ({ valor: comuna, texto: comuna }))
}
