<p align="center"><img src="src/assets/images/logo-v1.webp" alt="Sonido Vivo Logo" width=150></p>

<h1 align="center">Sonido Vivo</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Curso-DSY1104%20Desarrollo%20FullStack%20II-blue" alt="Curso">
  <img src="https://img.shields.io/badge/React-%2320232a.svg?logo=react&logoColor=%2361DAFB" alt="React">
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=fff" alt="Vite">
  <img src="https://img.shields.io/badge/React-Bootstrap-7952B3?logo=bootstrap&logoColor=fff" alt="Bootstrap">
</p>

<p align="center">Proyecto semestral para Desarrollo Fullstack II</p>

<hr>

https://github.com/user-attachments/assets/0d3608d1-6281-43cd-9c6c-8356147f8acc

# Equipo Vio Coders

## Descripción

**Sonido Vivo** es la tienda online de una tienda **ficticia** de instrumentos musicales y equipos de sonido de Viña del Mar. Este repositorio es el frontend (React + Vite); los datos vienen de la API de [Sonido-Vivo-Backend](https://github.com/pepestack/Sonido-Vivo-Backend) (Express, PostgreSQL, AWS Lambda y RDS).

### Integrantes (Grupo 1)
- José Calderón (jv.calderon@duocuc.cl)
- Sebastian Navarro (seba.navarro@duocuc.cl)
- Sebastian Apablaza (se.apablazap@duocuc.cl)

## Enlaces

| Recurso | Dirección |
|---|---|
| Página web (EC2 + Caddy) | `http://<ip-publica-ec2>` |
| API (AWS Lambda) | `https://<url-id>.lambda-url.<region>.on.aws/api/v1` |
| Swagger UI | `https://<url-id>.lambda-url.<region>.on.aws/api-docs` |
| Repositorio del backend | [Sonido-Vivo-Backend](https://github.com/pepestack/Sonido-Vivo-Backend) |
| Documentación (ERS, manual de usuario, cobertura) | [Carpeta de Google Drive](https://drive.google.com/drive/folders/1EJjJFc3k6ODmLO0U0dgBItvyFLxsx0sy?usp=sharing) |
| Video de presentación | [Enlace a video de presentación](https://drive.google.com/file/d/13K7ZDzBTFcu2AzH3aZlYMlYx4a24GW_s/view?usp=sharing) |

Swagger se abre con la dirección de Lambda, porque Caddy solo reenvía las rutas `/api/`.

## Funcionalidades

**Público y Cliente**
- Catálogo por categorías, ofertas, búsqueda y ficha de producto.
- Carrito y compra como invitado o con sesión. La API valida el stock al confirmar (`409` si no alcanza) y descuenta el inventario.
- Despacho a las 16 regiones de Chile o retiro en la tienda de Viña del Mar.
- Pago simulado con tarjeta o con **Webpay Plus** en el ambiente de integración de Transbank (sin cobros reales). Si el pago se rechaza o se anula, el pedido se cancela y el stock se repone. Datos de prueba: tarjeta VISA `4051 8856 0044 6623`, CVV `123`; RUT `11.111.111-1`, clave `123`.
- *Mis pedidos*: comprobante con número de seguimiento (se asigna al despachar) e historial de estados.
- *Mi perfil*: ver y editar los datos propios.
- Mapa interactivo de la tienda en *Contacto* y *Nosotros*.

**Vendedor** (panel `/admin`)
- Pedidos: listado con filtro por estado y cambio de estado con confirmación (*Despachado*, *Entregado*). Un pedido con Webpay no avanza hasta que el pago esté aprobado.
- Inventario y categorías: crear y editar.
- Stock crítico: productos con stock igual o menor a su nivel crítico, calculado por la API.
- Reportes de ventas por rango de fechas: totales, pedidos por estado, más vendidos y ventas por día.
- Perfil propio y acceso a la tienda con *Ver tienda*.

**Administrador**: todo lo del Vendedor, más la gestión de usuarios, eliminar productos y categorías, y cancelar pedidos *En preparación* (el stock se repone).

**Inicio de sesión con Google** (OAuth 2.0 / OpenID Connect): la API verifica el token de Google y abre la sesión de la cuenta con ese correo; si no existe, lleva al registro con nombre, apellido y correo ya completados. Si no se añade el id del cliente de google cloud en `.env`, el botón simplemente no se muestra.

**Sesión y permisos**: el token JWT se guarda en `localStorage`, por lo que la sesión se conserva al recargar. Las rutas del panel se protegen por rol y la API vuelve a validar cada permiso; si responde `401`, la sesión se cierra.

## Arquitectura

Los componentes siguen **Atomic Design** (átomos, moléculas, organismos y plantillas) y las páginas solo los combinan. Las llamadas a la API pasan por servicios centralizados con **Axios**.

```
src/
├── components/   atoms · molecules · organisms · templates (plantillas sin datos)
├── layouts/      conectan las plantillas con sesión, carrito y navegación
├── routes/       protección de rutas (ej. solo Administrador)
├── pages/        páginas públicas y del panel (pages/admin)
├── context/      sesión, carrito, productos, categorías y pedidos
├── services/     una función por operación de la API
├── dto/          adaptan los datos entre la API y la interfaz
├── hooks/        lógica reutilizable (formularios, consultas, título)
├── data/         datos fijos (regiones, navegación, tienda)
└── utils/        formato, validaciones, roles y rutas
```

| Pieza | Dónde |
|---|---|
| Instancia de Axios (dirección base, token `Bearer`, cierre de sesión en `401`) | `src/services/api.js` |
| Servicios | `sesionService`, `usuarioService`, `productoService`, `categoriaService`, `pedidoService`, `reporteService` |
| DTO | `src/dto/usuario.dto.js`, `producto.dto.js`, `categoria.dto.js` |
| Estado compartido | `src/context/` (`SesionContext`, `ProductosContext`, `CategoriasContext`, `PedidosContext`, `CarritoContext`) |
| Mensajes de error de la API | `src/services/errores.js` |

El carrito y los mensajes de contacto se guardan en `localStorage`; todo lo demás se lee y se escribe en la API.

## Ejecución

Requisitos: Node.js 24 o superior y npm 11 o superior.

```bash
git clone https://github.com/pepestack/Sonido-Vivo.git
cd Sonido-Vivo
npm install
npm run dev        # http://localhost:5173
```

Para elegir la API, copie `.env.example` a `.env` y defina `VITE_API_URL` (terminada en `/api/v1`, sin `/` al final). Sin `.env` se usa `http://localhost:3000/api/v1`, la API local del [backend](https://github.com/pepestack/Sonido-Vivo-Backend). Para mostrar *Continuar con Google*, defina `VITE_GOOGLE_CLIENT_ID` con el ID de cliente OAuth de Google Cloud (el mismo que `GOOGLE_CLIENT_ID` en la API) y agregue `http://localhost:5173` como origen autorizado; sin él, el botón no aparece. Vite solo lee `.env` al iniciar.

La API solo acepta los orígenes de su variable `CORS_ORIGIN`: agregue la dirección exacta de la página (por ejemplo `http://localhost:5173`).

## Pruebas

Las pruebas usan **Vitest** y **React Testing Library** y están junto al código que prueban (`*.test.js` y `*.test.jsx` dentro de `src/`).

| Comando | Qué hace |
|---|---|
| `npm test` | Ejecuta las pruebas en modo observador |
| `npm run test:run` | Ejecuta todas las pruebas una vez |
| `npm run test:cov` | Ejecuta las pruebas con reporte de cobertura (terminal y `coverage/index.html`) |

El resumen de la última medición está en [docs/reporte-de-cobertura.html](docs/reporte-de-cobertura.html).

## Despliegue (EC2 + Caddy)

[Caddy](https://caddyserver.com/docs/install) entrega la compilación y reenvía `/api/` a Lambda, así la página y la API comparten origen y no hace falta CORS.

1. Compilar con `VITE_API_URL=/api/v1` en `.env` y copiar a una carpeta que Caddy pueda leer:

   ```bash
   npm install && npm run build
   sudo mkdir -p /var/www/sonidovivo
   sudo rm -rf /var/www/sonidovivo/*
   sudo cp -r dist/* /var/www/sonidovivo/
   ```

2. Configurar `/etc/caddy/Caddyfile` (host de Lambda sin ruta ni `/` final):

   ```caddy
   :80 {
       root * /var/www/sonidovivo
       encode gzip

       handle /api/* {
           reverse_proxy https://<url-id>.lambda-url.<region>.on.aws {
               header_up Host {upstream_hostport}
               header_up -Origin
           }
       }

       # React Router: cualquier ruta carga index.html
       handle {
           @assets path /assets/*
           header @assets Cache-Control "public, max-age=31536000, immutable"
           try_files {path} /index.html
           file_server
       }
   }
   ```

3. Aplicar: `sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy`.

Google solo acepta orígenes `localhost` o HTTPS: para usar *Continuar con Google* en el servidor, sirva la página con un dominio (Caddy obtiene el certificado solo) y agréguelo como origen autorizado. Para Webpay, la API necesita `FRONTEND_URL` y una `API_URL` completa.

## Créditos

Animaciones adaptadas al proyecto (no son copias exactas):

| Animación | Origen | Dónde se usa |
|---|---|---|
| Spotlight Card | [React Bits](https://reactbits.dev) | Tarjetas de la presentación en el inicio (`molecules/SpotlightCard`) |
| Morph Slider | [React Bits](https://reactbits.dev) | Carrusel principal, con `motion` en lugar de `gsap` (`organisms/MorphSlider`) |
| Splitting Text | [Animate UI](https://animate-ui.com) | Título "Sonido Vivo" del inicio |
| Image Zoom | [Animate UI](https://animate-ui.com) | Imagen en el detalle de producto |
| Effect | [Animate UI](https://animate-ui.com) | Entrada de las grillas de categorías y productos |

## Bitácora

> **Nota (2026-10-22):** Sebastian Navarro cambió de cuenta de GitHub. Desde hace una semana trabaja solo con **sebi-nvrro**; los commits anteriores firmados como **sebi-nm** también son suyos.

<!-- SUMMARY:START -->
### 2026-10-24
- **José Calderón**: Corrigió componentes que no seguían Atomic Design, proteger vistas de Admin, entre otros bugfixes.

### 2026-10-23

- **Sebastiana-pablaza**: Implementó la integración de dos nuevos banners en el carrusel principal del sitio.
- **José Calderón**: Optimizó la arquitectura de componentes y el estilo visual del proyecto, consolidando elementos de interfaz y ajustando la estrategia de pruebas unitarias.

### 2026-10-22

- **José Calderón**: Implementó mejoras visuales y animaciones interactivas en la interfaz de usuario, además de actualizar la documentación del proyecto.
- **Sebastian Navarro**: Desarrolló la gestión de categorías, integró la lógica de ofertas en el catálogo y realizó ajustes funcionales en la navegación y el carrito.

### 2026-10-21

Sin actividad en las últimas 24 horas.

### 2026-10-20

- **José Calderón**: Implementó la gestión de sesiones, el flujo de pedidos y diversas funcionalidades administrativas, además de fortalecer la cobertura de pruebas unitarias.
- **Sebastiana-pablaza**: Desarrolló y ejecutó las pruebas unitarias correspondientes a los componentes de las secciones de blog y nosotros.

### 2026-10-19

- **Sebastian Navarro (previamente sebi-nm)**: Implementó nuevas funcionalidades en el panel administrativo, integró herramientas de testing y realizó ajustes de refactorización y corrección de errores en la interfaz.
- **José Calderón**: Optimizó la lógica del carrito de compras, fortaleció las validaciones de registro y actualizó dependencias para mejorar la seguridad y estructura del proyecto.

### 2026-10-18

Sin actividad en las últimas 24 horas.

### 2026-10-17

- **sebi-nm**: Implementó funcionalidades de gestión de usuarios en el panel administrativo y realizó correcciones de accesibilidad y estructura en diversos componentes.
- **Sebastiana-pablaza**: Desarrolló la página dinámica de detalle del blog y refactorizó los componentes de visualización para unificar la gestión de artículos.
- **José Calderón**: Optimizó la estructura de la página de nosotros y amplió las capacidades del panel administrativo para la gestión de productos y validaciones de formularios.

### 2026-10-16

- **José Calderón**: Implementó nuevas funcionalidades en el panel de administración, optimizó la estructura de los formularios y refactorizó el manejo de imágenes y componentes.
- **sebi-nm**: Desarrolló vistas clave para productos y usuarios, implementó la persistencia de datos en el navegador y corrigió errores de navegación y diseño en las plantillas.

### 2026-10-15

Sin actividad en las últimas 24 horas.

### 2026-10-14

- **José Calderón**: Lideró una reestructuración profunda de la arquitectura del proyecto, optimizando la gestión de contextos, refactorizando componentes clave y añadiendo nuevas funcionalidades de navegación y búsqueda.

### 2026-10-13

- **José Calderón**: Refactorizó la estructura de los hooks en PlantillaPublica y optimizó el flujo de trabajo de la bitácora para excluir registros automatizados.

### 2026-10-11

- **José Calderón**: Refactorizó el componente ListaEnlaces para centralizar sus propiedades y optimizó la estructura del footer mediante la implementación del atributo onNavegar.

### 2026-10-10

- **José Calderón**: Refactorizó la estructura de los componentes atómicos para centralizar sus propiedades y organizar los archivos en carpetas independientes.

### 2026-10-09

- **José Calderón**: Implementó la automatización de la bitácora en el README mediante GitHub Actions y actualizó el modelo de Gemini utilizado en el script.
<!-- SUMMARY:END -->
