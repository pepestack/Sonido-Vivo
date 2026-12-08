// Tienda física de Sonido Vivo. Es también el único punto de retiro (checkout: "Retiro en tienda").
// La dirección es ficticia, como la tienda; las coordenadas apuntan al centro de Viña del Mar.
const latitud = -33.0246
const longitud = -71.5518
// margen del recuadro que muestra el mapa alrededor de la tienda (en grados)
const margen = 0.006

export const tienda = {
  nombre: 'Sonido Vivo',
  direccion: 'Av. Valparaíso 1250',
  comuna: 'Viña del Mar',
  region: 'Región de Valparaíso',
  horario: 'Lunes a sábado, 10:00 a 19:30',
  referencia: 'En el centro de Viña del Mar, a pasos de Plaza Vergara.',
  latitud,
  longitud,
  mapaEmbebido:
    'https://www.openstreetmap.org/export/embed.html' +
    `?bbox=${longitud - margen}%2C${latitud - margen}%2C${longitud + margen}%2C${latitud + margen}` +
    `&layer=mapnik&marker=${latitud}%2C${longitud}`,
  // abre la ruta desde la ubicación de quien la consulta hasta la tienda
  comoLlegar: `https://www.google.com/maps/dir/?api=1&destination=${latitud},${longitud}`,
  verMapaGrande: `https://www.openstreetmap.org/?mlat=${latitud}&mlon=${longitud}#map=17/${latitud}/${longitud}`,
}
