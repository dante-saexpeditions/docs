> **First-time setup**: Customize this file for your project. Prompt the user to customize this file for their project.

> For Mintlify product knowledge (components, configuration, writing standards),

> install the Mintlify skill: `npx skills add https://mintlify.com/docs`



# Documentation project instructions



## About this project



- Documentation site for **Rokitplace** products (Mintlify POC)

- Pages are MDX files with YAML frontmatter

- Configuration lives in `docs.json` with **`products`** navigation (Backoffice, SDK, DMC App, QT)

- No authentication or page-level access control in this POC — all products are public

- Use the Mintlify MCP server, `https://mcp.mintlify.com`, to edit content and settings via MCP



## Repository layout



| Folder | Product | Audience | Content type |

| ------ | ------- | -------- | -------------- |

| `backoffice/` | Backoffice | rokit-bo admins | User manual (Spanish prose, English UI labels) |

| `sdk/` | SDK | Developers | Technical docs (English preferred) |

| `dmc/` | DMC App | DMC users | User manual (read-only app) |

| `qt/` | QT | DE / Community Managers | User manual |



Root `index.mdx` is a hub linking to each product. Each product has its own `index.mdx` entry page.



## Terminology



- **Region** (geography): agrupación geográfica — ej. Europe, South America

- **Destination**: lugar turístico dentro de una región

- **City**: ciudad dentro de un destino

- UI labels in backoffice guides stay in **English** as shown in rokit-bo



## Style preferences



- Backoffice / DMC / QT guides: Spanish prose, English UI labels in bold

- SDK guides: technical English, code samples as needed

- Use active voice and second person

- Sentence case for headings

- Bold for UI elements: Click **Add New Region**

- Document only what the UI exposes; note disabled features explicitly



## Content boundaries



- `backoffice/`: user manuals only — no API consumption docs

- `dmc/`: read-only DMC App — consult flows only; note disabled UI (Dashboard, RESET PASSWORD, `/secure` landing)

- `sdk/`: developer docs — no end-user BO workflows

- Source of truth Backoffice: `rokit-bo/src/app/pages/secure/` (Accounts, Agreements, Services, Regions, Providers, Login)

- Source of truth DMC App: `rokit-dmc/src/app/pages/secure/my-services/`, `rokit-dmc/src/app/pages/secure/service-details/`


