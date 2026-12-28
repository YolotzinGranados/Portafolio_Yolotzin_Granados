# Portafolio — Yolotzin Granados Mendoza

Portafolio profesional de proyectos académicos, orientado al desarrollo Full Stack, IoT, Cloud, bases de datos y computación gráfica.

**Sitio:** https://yolotzingranados.github.io/Portafolio_Yolotzin_Granados/

## Proyectos destacados

- VehiculoIntegral
- ERP & E-commerce
- GastroHub (repositorio privado)
- Videojuego 3D y VR
- Lenguajes y Autómatas

## Estructura

- `index.html`: contenido, navegación y secciones.
- `assets/styles.css`: diseño responsivo.
- `assets/app.js`: fichas de proyectos y navegación.
- `assets/iot-cover.webp`: ilustración conceptual del proyecto IoT.

El portafolio es estático y no requiere dependencias, claves ni backend.

## Desarrollo local

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000/` desde el navegador.

## Publicación

GitHub Pages, rama `master`, carpeta raíz (`/`). Los recursos usan rutas relativas para conservar compatibilidad con la URL de proyecto.

Las ilustraciones son conceptuales; no representan capturas reales de las aplicaciones.

## Demostraciones

- VehiculoIntegral y ERP: enlaces a las publicaciones existentes de sus frontends. Los servicios, la autenticación, el hardware y PHP/MySQL dependen de su infraestructura original.
- `demos/videojuego-3d/`: demo del código del repositorio videojuego-3D, revisión `1148314e153d45698fff392b06bdb4361e197c04`. Las texturas y modelos públicos se cargan de esa revisión. Ajustes locales de rutas y eventos de AnimationMixer; requiere WebGL, teclado e internet. La versión VR se mantiene como repositorio, pendiente de validación con visor.
- `demos/lenguajes-automatas/`: analizador Python original (revisión `b1cb411d8343cb7ee8fce03148ffdbf3d0ce458b`) ejecutado mediante Pyodide. Conserva el comportamiento y las limitaciones del intérprete; requiere internet para cargar el runtime.
- `demos/gastrohub/`: demostración interactiva aislada con datos de ejemplo y código nuevo. No incorpora ni revela archivos del repositorio privado, y no usa su API.

**ERP:** para entrar al frontend de prueba usa valores ficticios, por ejemplo `demo@example.com` y `demo`; no son credenciales del backend. La validación del frontend es local y no procesa pagos reales.
