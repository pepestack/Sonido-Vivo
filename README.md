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

# Equipo Vio Coders

## Descripción

**Sonido Vivo** es un sistema web integral diseñado para modernizar las operaciones de la **ficticia** tienda de instrumentos musicales y equipos de sonido ubicados en Viña del Mar, Región de Valparaíso. El propósito del proyecto es aplicar los conocimientos de la asignatura, que tiene como núcleo usar React y sus librerias, como solución para centralizar y agilizar las operaciones de la tienda en una aplicación.

### Integrantes (Grupo 1):
- José Calderón (jv.calderon@duocuc.cl)
- Sebastian Navarro (seba.navarro@duocuc.cl)
- Sebastian Apablaza (se.apablazap@duocuc.cl)

## Tabla de Contenidos
- [Direcciones públicas](#direcciones-públicas)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Ejecución](#ejecución)
- [Conexión con la API](#conexión-con-la-api)
- [Despliegue con Caddy](#despliegue-con-caddy)
- [Pruebas unitarias](#pruebas-unitarias)
- [Material Complementario](#material-complementario)

## Direcciones públicas

| Recurso | Dirección |
|---|---|
| Página web (EC2 + Caddy) | `http://<ip-publica-ec2>` |
| API (AWS Lambda) | `https://<url-id>.lambda-url.<region>.on.aws/api/v1` |
| Swagger UI | `https://<url-id>.lambda-url.<region>.on.aws/api-docs` |

Swagger se abre con la dirección de Lambda, porque Caddy solo reenvía las rutas `/api/`.

## Estructura del proyecto

El sistema seguirá el patrón de diseño **Atomic Design**, que modulariza cada elemento de la aplicación jerarquicamente, para facilitar la reutilización y escalamiento del proyecto.

```
src/
├── components/
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── pages/
├── data/
├── dto/
├── services/
├── context/
├── hooks/
└── utils/
```

## Ejecución

Para ejecutar el sistema debe tener instalado Node y npm en su equipo, puede usar nvm o descargarlo de un proveedor confiable.

Luego clone el repositorio con `git clone`, entre al directorio de Sonido-Vivo y ejecute `npm install`

Una vez instaladas las dependencias ejecute `npm run dev`

Ya iniciado, Vite mostrará en la terminal la dirección local donde se encuentra disponible la aplicación. Por defecto, puede accederse desde:

`http://localhost:5173`

Para detener el servidor de desarrollo, presione:

`Ctrl + C`

## Conexión con la API

El inicio de sesión, el registro, la gestión de usuarios, el catálogo de productos (tienda y panel), las categorías y los pedidos (checkout, mis pedidos y panel) usan la API de [Sonido-Vivo-Backend](https://github.com/pepestack/Sonido-Vivo-Backend) (Express y PostgreSQL, desplegada en AWS Lambda y RDS). Las solicitudes se hacen con **Axios**.

### Configuración

1. Copie `.env.example` a `.env` en la raíz del proyecto.
2. En `VITE_API_URL` escriba la dirección de la API, terminada en `/api/v1` y sin `/` al final:

   ```
   VITE_API_URL=https://<url-id>.lambda-url.<region>.on.aws/api/v1
   ```

3. Reinicie `npm run dev`. Vite solo lee `.env` al iniciar.

Si `.env` no existe, la aplicación usa una API local en `http://localhost:3000/api/v1`, como la que levanta `npm start` en el repositorio del backend. El archivo `.env` no se sube al estar en .gitignore.

### CORS

La API solo responde a los orígenes de su variable `CORS_ORIGIN`. Debe incluir la dirección exacta de la página, con protocolo y puerto, por ejemplo `http://localhost:5173`. Para varios orígenes, sepárelos con comas. Configure CORS solo en la API (Express) y no en la Function URL de Lambda: si ambos lo agregan, el navegador rechaza la respuesta al duplicarse.

Esto aplica al desarrollo local. En el servidor la página llama a la API a través de Caddy, en el mismo origen, por lo que no hace falta agregar su IP (ver [Despliegue con Caddy](#despliegue-con-caddy)).

### Organización del código

| Pieza | Dónde | Qué hace |
|---|---|---|
| Instancia de Axios | `src/services/api.js` | Dirección base, tiempo máximo y token `Bearer` de la sesión |
| Services | `src/services/sesionService.js`, `src/services/usuarioService.js`, `src/services/productoService.js`, `src/services/categoriaService.js`, `src/services/pedidoService.js` | Una función por operación de la API |
| DTO | `src/dto/usuario.dto.js`, `src/dto/producto.dto.js`, `src/dto/categoria.dto.js` | Arma el cuerpo que exige la API y adapta sus respuestas |
| Estado del catálogo | `src/context/ProductosContext.jsx` | Carga los productos al iniciar y expone `cargando`, `error` y las operaciones del CRUD |
| Estado de las categorías | `src/context/CategoriasContext.jsx` | Carga las categorías al iniciar y expone `cargando`, `error` y las operaciones del CRUD |
| Estado de los pedidos | `src/context/PedidosContext.jsx` | Pide los pedidos a la API: el Cliente recibe solo los suyos y el personal, todos |
| Sesión | `src/context/SesionContext.jsx` | Guarda `{ token, usuario }` en `localStorage`; al recibir un `401` con el token actual, cierra la sesión |
| Errores | `src/services/errores.js` | Convierte los errores de Axios en mensajes para la pantalla |

### Qué sigue siendo local

- **Carrito**: se guarda en `localStorage`. Al confirmar la compra, la API valida el stock (`409` si no alcanza), descuenta el inventario y registra el pedido.
- **Stock crítico y galería**: la API no los guarda (corresponden al examen final). `src/dto/producto.dto.js` los completa con los datos locales del mismo código (`src/data/listaProductos.js`), junto con la imagen cuando la API no trae una. El precio de oferta sí viene de la API (`precioPromocional`).
- **Mensajes de contacto**: se guardan en `localStorage`.

En la tienda y en el panel, los productos se identifican por su código (`/producto/GA001`), igual que antes. El id numérico que usa la API se guarda en `idApi` y solo se usa para modificar y eliminar.

La dirección de una categoría (`/categoria/baterias`) se arma con su nombre. Al renombrarla, sus productos se mantienen, porque en la base de datos apuntan al id de la categoría, pero su dirección cambia y los enlaces antiguos dejan de funcionar.

## Despliegue con Caddy

En el servidor (o cualquier máquina virtual Linux; nosotros probamos en una instancia EC2 con Ubuntu), [Caddy](https://caddyserver.com) entrega los archivos de `npm run build` y además reenvía las solicitudes `/api/` a la API en Lambda. Así el navegador llama a la misma dirección de la página y no hay CORS que configurar, aunque cambie la IP pública del servidor.

La configuración va en `/etc/caddy/Caddyfile` y el servicio corre con el usuario `caddy`. Para instalarlo en Debian o Ubuntu desde el repositorio oficial:

```bash
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update
sudo apt install caddy
```

### 1. Compilar

Vite escribe `VITE_API_URL` dentro de los archivos al compilar: el `.env` solo se necesita en la máquina donde se ejecuta `npm run build`. En el servidor use una ruta relativa, que Caddy reenvía:

```
VITE_API_URL=/api/v1
```

```bash
git pull
npm install
npm run build
sudo mkdir -p /var/www/sonidovivo
sudo rm -rf /var/www/sonidovivo/*
sudo cp -r dist/* /var/www/sonidovivo/
```

Se copia a `/var/www` porque Caddy (usuario `caddy`) no puede leer `/home/ubuntu`. Repita la copia después de cada compilación.

### 2. Configurar Caddy

Reemplace el contenido de `/etc/caddy/Caddyfile` por:

```caddy
:80 {
    root * /var/www/sonidovivo
    encode gzip

    # /api/... se reenvía a la API en Lambda: para el navegador es el mismo origen, sin CORS
    handle /api/* {
        reverse_proxy https://<url-id>.lambda-url.<region>.on.aws {
            header_up Host {upstream_hostport}
            header_up -Origin
        }
    }

    # React Router: cualquier ruta (/admin/usuarios, /catalogo...) carga index.html
    handle {
        # los archivos con hash pueden guardarse en caché mucho tiempo
        @assets path /assets/*
        header @assets Cache-Control "public, max-age=31536000, immutable"

        try_files {path} /index.html
        file_server
    }
}
```

Escriba el host de Lambda sin `/` final ni ruta: Caddy reenvía la ruta completa (`/api/v1/...`) tal como llega. Para validar y aplicar los cambios:

```bash
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

Si el servidor tiene un dominio apuntando a su IP, puede escribirlo en lugar de `:80` (por ejemplo `sonidovivo.cl {`) y Caddy obtendrá y renovará el certificado HTTPS por sí solo.

### 3. Comprobar

```bash
curl -i -X POST http://localhost/api/v1/auth/login -H "Content-Type: application/json" -d '{"correo":"x@x.cl","contrasena":"x"}'
```

| Respuesta | Significado |
|---|---|
| `401` o `400` con JSON | Identifica que las credenciales son inválidas, o sea el reenvío funciona |
| `405` sin JSON | Caddy no está usando el bloque `/api/*` y respondió con los archivos estáticos: revise `/etc/caddy/Caddyfile` y `sudo systemctl status caddy` |
| `502` o `504` | Caddy no llega a Lambda: revise el host y `sudo journalctl -u caddy -n 50` |

En el navegador, la pestaña Red (XHR) debe mostrar `http://<ip-del-servidor>/api/v1/auth/login`.

## Pruebas unitarias

El proyecto usa **Vitest** y **React Testing Library**. Las pruebas están junto al código que prueban (archivos `*.test.js` y `*.test.jsx` dentro de `src/`).

Con las dependencias instaladas (`npm install`), puede ejecutar:

| Comando | Qué hace |
|---|---|
| `npm test` | Ejecuta las pruebas en modo observador (se repiten al guardar cambios) |
| `npm run test:run` | Ejecuta todas las pruebas una sola vez y muestra el resultado |
| `npm run test:cov` | Ejecuta las pruebas y genera el reporte de cobertura |

El reporte de cobertura se muestra en la terminal y además se genera en `coverage/index.html`, que puede abrir en el navegador. El resumen de la última medición está en [docs/reporte-de-cobertura.html](docs/reporte-de-cobertura.html).

> **Nota:** la prueba `FormularioProducto.test.jsx` falla a propósito, para analizarla en la presentación. Como hay una prueba en rojo, Vitest no genera el reporte de cobertura por defecto. Para obtenerlo de todas formas, ejecute:
>
> `npm run test:cov -- --coverage.reportOnFailure`

### Requisitos
- Node.js 24.x o superior
- npm 11.x o superior
- Navegador web moderno (Chrome, Firefox, Edge, etc.)


## Material Complementario

[Carpeta de Google Drive con documentación (ERS y otros)](https://drive.google.com/drive/folders/1EJjJFc3k6ODmLO0U0dgBItvyFLxsx0sy?usp=sharing)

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
