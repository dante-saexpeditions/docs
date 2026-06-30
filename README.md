# Rokitplace Docs

Portal de documentación de **Rokitplace**, construido con [Mintlify](https://mintlify.com). POC multi-producto: un solo sitio, cuatro audiencias separadas por **Products** en la navegación.

## Productos

| Product | Audiencia | Estado |
| ------- | --------- | ------ |
| [Backoffice](/backoffice/index) | Administradores | Manual completo v1 (módulos implementados) |
| [SDK](/sdk/index) | Desarrolladores | Overview, arquitectura y entry points |
| [DMC App](/dmc/index) | Usuarios DMC | My Services, variantes, precios y descripciones |
| [QT](/qt/index) | DE / Community Managers | Placeholder |

## Estructura del repositorio

```text
rokitplace-test-docs/
├── docs.json
├── index.mdx
├── backoffice/
│   ├── index.mdx
│   └── guides/
│       ├── overview.mdx
│       ├── login.mdx
│       ├── accounts/
│       ├── agreements/
│       ├── services/
│       ├── regions/
│       └── providers/
├── sdk/
│   ├── index.mdx
│   ├── overview.mdx
│   ├── architecture.mdx
│   └── entry-points.mdx
├── dmc/
└── qt/
```

## Backoffice — índice de guías

| Grupo | Páginas |
| ----- | ------- |
| Introducción | Index, Descripción general |
| Primeros pasos | Login |
| Cuentas | Overview, Gestionar cuentas |
| Acuerdos | Overview, Gestionar acuerdos |
| Servicios | Overview, Listado, Detalle y variantes |
| Geografía | Overview, Regiones, Destinos, Ciudades, Búsqueda |
| Proveedores | Overview, Gestionar proveedores |

Fuente funcional: `rokit-bo/src/app/pages/secure/`.

## Desarrollo local

```bash
npm i -g mint
cd rokitplace-test-docs
mint dev
```

Abre `http://localhost:3000` y usa el selector de producto en la barra superior.

## Publicar

Conecta el repo con Mintlify (GitHub App). Los pushes a la rama configurada despliegan automáticamente.
