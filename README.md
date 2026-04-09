<h1 align="center"> App MVC ING Web </h1>

<p align="center">
  Aplicación web construida con JavaScript puro aplicando el patrón de arquitectura
  <strong>MVC (Modelo - Vista - Controlador)</strong> con operaciones <strong>CRUD</strong>
  y un sistema de <strong>autenticación por sesión</strong>.
</p>

## Índice

- [Descripción del proyecto](#-descripción-del-proyecto)
- [Funcionalidades](#-funcionalidades)
- [Arquitectura MVC](#-arquitectura-mvc)
- [Estructura de archivos](#-estructura-de-archivos)
- [Cómo ejecutarlo](#-cómo-ejecutarlo)
- [Tecnologías utilizadas](#-tecnologías-utilizadas)
- [Autor](#-autor)
- [Licencia](#-licencia)

---

## Descripción del proyecto

Este proyecto es una aplicación web de gestión de usuarios que implementa el patrón de diseño **MVC** con clases ES6 independientes, siguiendo el principio de **responsabilidad única** (cada clase hace una sola cosa).

Incluye un sistema de **autenticación** que protege las rutas: ningún usuario puede acceder al panel CRUD sin haber iniciado sesión previamente. Una vez autenticado, puede **crear, leer, actualizar y eliminar** registros de usuarios desde una interfaz limpia e intuitiva.

---

##  Funcionalidades

- `Autenticación`: el usuario inicia sesión con usuario y contraseña. Las credenciales se validan contra el `AuthModel`.
- `Protección de rutas`: cualquier URL del panel es inaccesible sin sesión activa. La guarda de ruta vive en `AppController.render()`.
- `Crear usuario`: formulario modal con nombre, email y rol. Se guarda en `UserModel`.
- `Leer usuarios`: tabla con todos los usuarios registrados, actualizada en cada operación.
- `Editar usuario`: modal prellenado con los datos actuales, permite modificar cualquier campo.
- `Eliminar usuario`: confirmación antes de borrar para evitar eliminaciones accidentales.
- `Cerrar sesión`: limpia la sesión y redirige al login automáticamente.
- `Métricas en tiempo real`: contador de usuarios totales y admins, actualizado tras cada operación CRUD.

---

## Arquitectura MVC

El proyecto está dividido en **4 clases**, cada una en su propio archivo:

```
┌──────────────────────────────────────────────────────────┐
│                      USUARIO                             │
│              (interactúa con la Vista)                   │
└───────────────────────┬──────────────────────────────────┘
                        │ eventos (click, submit)
                        ▼
┌──────────────────────────────────────────────────────────┐
│               AppController (Controlador)                │
│  · Escucha eventos de la Vista                           │
│  · Llama métodos de los Modelos                          │
│  · Decide qué página renderizar (guarda de ruta)         │
└────────────┬─────────────────────────────┬───────────────┘
             │                             │
             ▼                             ▼
┌────────────────────────┐   ┌─────────────────────────────┐
│   UserModel (Modelo)   │   │    AuthModel (Modelo)       │
│  · Almacena usuarios   │   │  · Gestiona la sesión       │
│  · CRUD sobre datos    │   │  · Valida credenciales      │
└────────────────────────┘   └─────────────────────────────┘
             │                             │
             └──────────────┬──────────────┘
                            ▼
             ┌──────────────────────────────┐
             │       AppView (Vista)        │
             │  · Genera HTML puro          │
             │  · loginPage()               │
             │  · dashboardPage()           │
             │  · modalForm()               │
             └──────────────────────────────┘
```

| Clase           | Capa        | Responsabilidad                                         |
| `UserModel`     | Modelo      | Datos de usuarios y operaciones CRUD |
| `AuthModel`     | Modelo      | Sesión activa y validación de credenciales |
| `AppView`       | Vista       | Generación del HTML (nunca toca datos directamente) |
| `AppController` | Controlador | Conecta modelos con la vista y maneja todos los eventos |

---

## Estructura de archivos

```
mvc-crud-app/
│
├── index.html                 ← Punto de entrada HTML
├── styles.css                 ← Estilos globales de la aplicación
├── main.js                    ← Instancia las clases e inicia la app
│
├── models/
│   ├── UserModel.js           ← Clase Modelo: datos y CRUD de usuarios
│   └── AuthModel.js           ← Clase Modelo: sesión y autenticación
│
├── views/
│   └── AppView.js             ← Clase Vista: renderizado HTML
│
└── controllers/
    └── AppController.js       ← Clase Controlador: lógica y eventos
```

Los scripts se cargan en el `index.html` en orden de dependencias:

```html
<script src="models/UserModel.js"></script>    <!-- 1. Sin dependencias -->
<script src="models/AuthModel.js"></script>    <!-- 2. Sin dependencias -->
<script src="views/AppView.js"></script>       <!-- 3. Sin dependencias -->
<script src="controllers/AppController.js"></script> <!-- 4. Usa las anteriores -->
<script src="main.js"></script>                <!-- 5. Instancia todo -->
```

---


## Cómo ejecutarlo

Este proyecto **no requiere instalación de dependencias**, servidor ni Node.js.

**Abrir directo en el navegador:**

1. Descarga o clona el repositorio
2. Abre el archivo `index.html` con doble clic en cualquier navegador moderno

**Credenciales de prueba:**

| Usuario | Contraseña |
| `admin` | `1234`     |
| `demo`  | `demo`     |

---

## Tecnologías utilizadas

- **HTML5** — estructura semántica de la aplicación
- **CSS3** — estilos y diseño responsivo sin frameworks externos
- **JavaScript ES6+** — lógica de negocio con clases, arrow functions, template literals, spread operator
- **Git** — control de versiones
- **GitHub** — repositorio remoto y portafolio

> No se utilizaron frameworks ni librerías externas.

---

## Autor

Matias Monteros 

---

## Licencia

Este proyecto está bajo la licencia **MIT**. Puedes usarlo, modificarlo y distribuirlo libremente con atribución.

```
MIT License — Copyright (c) 2026
```

---