# FastFood App

Aplicación web de práctica construida con React 19, TypeScript y Vite. El proyecto consume una API pública de productos de comida rápida y establece la base técnica para una interfaz de catálogo.

> **Estado actual:** el proyecto cuenta con la infraestructura de React y la integración inicial con la API, pero la interfaz de usuario aún no está implementada. El componente principal registra temporalmente la respuesta en la consola.

## Características

- Aplicación React configurada con `createRoot` y el modo estricto.
- TypeScript para tipado estático y mayor seguridad al trabajar con los datos.
- Integración inicial con una API REST de comida rápida mediante `fetch`.
- Contrato tipado para los productos (`id`, `name`, `price`, `image` y `category`).
- Vite como herramienta de desarrollo y empaquetado.
- React Compiler habilitado mediante el plugin de React y Babel.
- Reglas de ESLint para TypeScript y React Hooks.

## Tecnologías

| Categoría                | Tecnología                     |
| ------------------------ | ------------------------------ |
| Interfaz                 | React 19, React DOM            |
| Lenguaje                 | TypeScript                     |
| Desarrollo y compilación | Vite 8                         |
| Calidad de código        | ESLint 10, `typescript-eslint` |
| Gestión de paquetes      | npm                            |

## Inicio rápido

### Requisitos previos

- Node.js con soporte para las dependencias del proyecto.
- npm, que se instala junto con Node.js.

### Instalación

```bash
git clone https://github.com/rollingcodeschool/web14p_react_typescript.git
cd web14p_react_typescript
npm install
```

### Servidor de desarrollo

```bash
npm run dev
```

Vite mostrará en la terminal la URL local del proyecto, normalmente `http://localhost:5173`.

## Scripts disponibles

| Comando           | Descripción                                                                       |
| ----------------- | --------------------------------------------------------------------------------- |
| `npm run dev`     | Inicia el servidor de desarrollo con recarga automática.                          |
| `npm run build`   | Ejecuta la comprobación de TypeScript y genera el build de producción en `dist/`. |
| `npm run lint`    | Analiza el código fuente con ESLint.                                              |
| `npm run preview` | Sirve localmente el build generado para comprobar la versión de producción.       |

## Fuente de datos

La función `getFastFood()` realiza una petición a:

```text
https://devsapihub.com/api-fast-food
```

La respuesta esperada se representa con la interfaz `FastFood`:

```ts
export interface FastFood {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
}
```

La petición actual se ejecuta una vez al montar `App` y los datos se muestran temporalmente en la consola del navegador. Las respuestas vacías o los errores de red no reciben todavía una interfaz de carga o manejo visual de errores.

## Estructura del proyecto

```text
src/
├── assets/          # Recursos gráficos del proyecto
├── helpers/
│   └── apiFetch.ts  # Consulta HTTP a la API de productos
├── types/
│   └── types.ts     # Tipos e interfaces compartidas
├── App.tsx          # Punto de integración inicial de la aplicación
├── App.css          # Estilos asociados al componente principal
├── index.css        # Estilos globales y variables visuales
└── main.tsx         # Entrada de React y montaje del árbol DOM
```

## Próximos pasos

- Renderizar el catálogo de productos a partir de la respuesta de la API.
- Mostrar estados de carga, datos vacíos y errores.
- Implementar una experiencia adaptable y accesible.
- Agregar filtros o búsqueda por categoría y nombre.
- Incorporar pruebas unitarias y de integración.

## Contribuciones

1. Crea una rama desde `main` con un nombre descriptivo.
2. Realiza cambios pequeños y enfocados.
3. Ejecuta `npm run lint` y `npm run build` antes de abrir un pull request.
4. Describe claramente el problema resuelto y cómo probar la solución.
