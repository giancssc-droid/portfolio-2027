# Ficha Técnica — `portfolio-2027` (`gianspinali.com`)

## 1. Resumen y versión actual
- **Proyecto:** Portafolio personal bilingüe (ES / EN) de Gian Spinali — diseño gráfico, branding, desarrollo web y operaciones digitales remotas.
- **Versión del paquete:** `1.0.0` (`gian-spinali-portfolio`, estructura cerrada).
- **Sitio en producción:** https://gianspinali.com (`www.gianspinali.com` redirige con `308` al dominio principal).
- **Repositorio GitHub:** https://github.com/giancssc-droid/portfolio-2027 (rama `main`, público).
- **Hosting y despliegue:** Vercel (`portfolio-2027`), con auto-deploy en cada push/commit a `main`.
- **DNS:** Spaceship (`launch1.spaceship.net`, `launch2.spaceship.net`) — `A` (`@` → `216.198.79.1`) y `CNAME` (`www` → `c0e59b9c796523fd.vercel-dns-017.com`).
- **Idiomas:** Español (por defecto) e inglés (selector `ES / EN` en el header y soporte por URL `?lang=en`).

---

## 2. Stack y estructura de archivos

### Stack tecnológico
| Capa | Tecnología | Versión |
| --- | --- | --- |
| UI / Framework | React + React DOM | `^19.1.0` |
| Lenguaje | TypeScript | `^5.8.3` |
| Bundler / Dev Server | Vite | `^6.3.5` |
| Estilos | Tailwind CSS v4 (`@tailwindcss/vite`) | `^4.1.7` |
| Animaciones | Motion (Framer Motion) | `^12.12.1` |
| Iconografía | Lucide React | `^0.511.0` |
| Tipografías | Plus Jakarta Sans, Instrument Serif, IBM Plex Mono | Google Fonts |

### Estructura del proyecto
```text
Portfolio2027/
├── index.html                        # Shell HTML, fuentes, favicon y metadatos Open Graph / Twitter
├── package.json                      # Dependencias y scripts (dev, build, preview)
├── tsconfig.json                     # Configuración TypeScript strict
├── vite.config.ts                    # Configuración Vite + React + Tailwind v4
├── vercel.json                       # Build config, headers de seguridad (CSP, HSTS) y caché
├── FICHA_TECNICA.md                  # Este documento
├── README.md                         # Resumen del repositorio
├── public/
│   ├── favicon.svg                   # Isotipo vectorial puro ("G" + punto #006AFF)
│   └── assets/                       # Imágenes estáticas servidas en /assets/*
└── src/
    ├── main.tsx                      # Entrypoint con <MotionConfig reducedMotion="user">
    ├── index.css                     # Tokens de color, fuentes, altura uniforme y reduced-motion
    ├── App.tsx                       # Layout base, header, navegación, filtros, galería y dock inferior
    ├── data/
    │   └── projects.ts               # Fuente única de datos (proyectos, perfil, métricas, trayectoria, habilidades, UI ES/EN)
    ├── hooks/
    │   └── useHorizontalGallery.ts   # Scroll horizontal (callback ref, rueda suavizada, arrastre con inercia, parallax)
    └── components/
        ├── GalleryCard.tsx           # Tarjeta de la fila horizontal (altura uniforme, React.memo)
        ├── ProjectModal.tsx          # Modal de caso de estudio (ficha, galería multipieza, ←/→/Esc)
        ├── IndexView.tsx             # Vista "Índice" en lista con vista previa fija al hover
        └── AboutView.tsx             # Vista "Info & Contacto" (perfil, contacto, trayectoria, habilidades e idiomas)
```

---

## 3. Decisiones y reglas estrictas de diseño

### Paleta de color (`src/index.css`)
- **Fondo principal (papel):** `#F3F2EE` (`--paper`)
- **Superficie elevada (tarjetas, modales, header/aside):** `#FAF9F6` (`--paper-elevated`)
- **Fondo de lámina neutra:** `#EAE8E1` (`--plate-bg`)
- **Fondo oscuro para logos claros transparentes:** `#151513` (`--plate-dark`, ej. Germán Bartender)
- **Tinta principal:** `#111110` (`--ink`)
- **Texto secundario:** `#474540` (`--ink-secondary`)
- **Texto tenue / metadatos (AA):** `#68645C` (`--ink-muted`)
- **Líneas divisorias:** `#DFDDD6` (`--hairline`) y `#C9C6BD` (`--hairline-strong`)
- **Único color de acento:** `#006AFF` (`--accent`)

### Tipografías
- **Titulares y cuerpo UI:** `Plus Jakarta Sans` (pesos `400`, `500`, `600`, `700`).
- **Acento editorial en cursiva:** `Instrument Serif` (`.font-editorial italic`) para subtítulos, roles y cierres de frase.
- **Metadatos, numeración y etiquetas:** `IBM Plex Mono` (`.font-eyebrow`, mayúsculas con tracking ligero y `tabular-nums`).

### Estilo visual y reglas que deben respetarse
- **Altura uniforme exacta en todas las cards:** la altura de la imagen se controla con `--plate-h: clamp(248px, 46dvh, 420px)`. Las tarjetas solo varían en *ancho* según proporción (`web`: `1.4563×`, `square`: `1×`, `portrait`: `0.8×`). **Cero desnivel vertical (`translate-y` alternado).**
- **Bordes rectos y finos:** `1px` en `#DFDDD6`, sin sombras pesadas ni bordes redondeados decorativos.
- **Movimiento sobrio y funcional:** rueda del ratón + arrastre con inercia suave, parallax sutil (`±9px`) dentro del marco de imagen, transiciones con `layoutId` y respeto estricto a `prefers-reduced-motion`.
- **Idioma bilingüe obligatorio:** todo texto visible nuevo debe incluir `es` y `en` (`Localized`).

### Qué evitar
- No agregar nuevos colores de acento (nada de neones, gradientes ni badges multicolor).
- No volver a introducir desplazamientos verticales escalonados ni alturas distintas por tarjeta.
- No usar imágenes de baja resolución ni capturas sin recortar bordes del navegador.
- No usar `target="_blank"` sin `rel="noopener noreferrer"`.
- No subir archivos PDF o personales viejos a `public/` mientras los botones de descarga estén deshabilitados.
- No usar `<text>` con fuentes del sistema dentro de `favicon.svg` (el preview de Vercel no tiene fuentes del sistema; usar solo `<path>` vectoriales).

---

## 4. Flujo de actualización mensual

### Dónde van los archivos nuevos
- **Carpeta exacta:** `public/assets/`
- **Cómo se referencian en código:** `/assets/nombre-del-archivo.ext` (sin `public/`).

### Convención de nombres, formato y peso
- **Nombres:** todo en **minúsculas**, sin espacios, sin tildes ni `ñ`, separados por guiones:
  - Portada única: `cliente-slug.jpg` o `cliente-slug.webp`
  - Serie de varias piezas: `cliente-slug-1.jpg`, `cliente-slug-2.jpg`, `cliente-slug-3.jpg`
  - Evitar dobles extensiones como `.jpg.png` o espacios como `Post 18.png`.
- **Formato recomendado:**
  - **Web / capturas / fotos:** `.jpg` o `.webp` (calidad `80–85`).
  - **Logos transparentes:** `.png` optimizado o `.svg`.
- **Dimensiones y peso recomendados:**
  - Formato `web`: `1200×824` a `1440×990` (ratio ~`1.45:1`).
  - Formato `portrait`: `1080×1350` (ratio `4:5` = `0.8:1`).
  - Formato `square`: `1080×1080` (ratio `1:1`).
  - Peso objetivo: **< 300 KB** por imagen (idealmente 120–250 KB; máximo 500 KB para PNG complejos).

### Qué archivo editar para registrar una nueva entrega
Solo se edita **`src/data/projects.ts`**, dentro del arreglo `PROJECTS`.
- Si quieres que aparezca **al principio** de la galería, añádelo como primer elemento (y actualiza los números `index: '01'`, `'02'`, etc. para mantener orden legible; el contador visual de la UI se calcula automáticamente).
- El contador de los filtros (`Todos`, `Web`, `Branding`, `Gráfico`) y el `XX / YY` inferior **se actualizan solos**.

### Ejemplo mínimo de entrada válida en `src/data/projects.ts`
```ts
{
  id: 'nuevo-cliente',
  index: '15',
  title: 'Nuevo Cliente',
  client: {
    es: 'Nuevo Cliente — Rubro',
    en: 'New Client — Industry',
  },
  category: 'branding', // 'web' | 'branding' | 'grafico'
  categoryLabel: { es: 'Branding', en: 'Branding' },
  location: { es: 'Cumaná, VE', en: 'Cumaná, VE' },
  periodLabel: { es: 'Reciente', en: 'Recent' },
  role: {
    es: 'Identidad Visual & Piezas Digitales',
    en: 'Visual Identity & Digital Assets',
  },
  summary: {
    es: 'Descripción breve del objetivo, enfoque visual y resultado del proyecto.',
    en: 'Brief summary of the project goal, visual approach, and outcome.',
  },
  deliverables: [
    {
      es: 'Entregable principal en español',
      en: 'Primary deliverable in English',
    },
  ],
  image: '/assets/nuevo-cliente-1.jpg',
  imageAlt: {
    es: 'Vista principal del proyecto Nuevo Cliente',
    en: 'Main visual for New Client project',
  },
  format: 'portrait', // 'web' | 'square' | 'portrait'
  imagePresentation: 'cover-center', // 'cover-top' | 'cover-center' | 'contain-light' | 'contain-dark'
},
```
*(Opcional: si tiene varias piezas para el modal, añade `galleryImages: [{ src, alt, caption }]`. Si tiene link externo, añade `externalUrl`, `externalLabel`, `externalBadge` y `externalKind: 'live' | 'live-redesigned' | 'archive'`).*

### Qué archivos NO tocar en una carga rutinaria
- `src/index.css` (paleta, tipografías y `--plate-h`)
- `src/App.tsx` (layout base, header, navegación, filtros y dock)
- `src/hooks/useHorizontalGallery.ts` (motor de rueda y arrastre)
- `src/components/GalleryCard.tsx`, `ProjectModal.tsx`, `IndexView.tsx`, `AboutView.tsx`
- `vercel.json`, `vite.config.ts`, `tsconfig.json`, `index.html`

### Pasos para verificar y desplegar
**Opción A — Local + GitHub:**
1. Copiar las imágenes nuevas en `public/assets/`.
2. Registrar la entrada en `src/data/projects.ts`.
3. Ejecutar en la raíz del proyecto:
   ```powershell
   npx tsc --noEmit
   npm run build
   ```
4. Probar localmente (opcional): `npm run preview` y revisar rueda del ratón, modal, filtro y cambio `ES / EN`.
5. Subir cambios a `main` en GitHub (`portfolio-2027`). Vercel compila y despliega automáticamente en **https://gianspinali.com** (~15–30 s).

**Opción B — Directo desde la web de GitHub:**
1. Subir imágenes en `public/assets/` → **Commit changes**.
2. Editar `src/data/projects.ts` con el lápiz → pegar la nueva entrada → **Commit changes**.
3. Esperar ~30 s y recargar **https://gianspinali.com** (`Ctrl + Shift + R`).

---

## 5. Pendientes para futuras versiones
- [ ] **CV actualizado:** cuando el PDF nuevo esté listo, subirlo como `public/cv.pdf`, actualizar los 3 botones deshabilitados (`App.tsx` y `AboutView.tsx`) y retirar `cv-2020.backup.pdf` del disco local.
- [ ] **Sincronizar y limpiar imágenes de Ezequiel Cortés en GitHub:** unificar nombres a `ezequiel-1.jpg`, `ezequiel-2.jpg`, `ezequiel-3.jpg` y eliminar copias sobrantes (`1ezequiel-1.jpg`, `2ezequiel-2.jpg`, `3ezequiel-3.jpg`, `Ezequiel Cortes s19-*.png` y `*.jpg.png` si no se usan).
- [ ] **Optimizar peso de assets pesados:** comprimir `pina-flyer.png` (1.42 MB), `cochiporki.jpg` (825 KB), `pina-logo.jpg` (824 KB), `ferrecumana.png` (814 KB) y `muzak.png` (634 KB) a `.webp` o `.jpg` optimizado para mejorar LCP.
- [ ] **Vercel Web Analytics:** opcionalmente habilitarlo desde el panel de Vercel (no requiere cambios de CSP porque carga desde `'self'`).
- [ ] **Definir destino de `gianspinalic.site` (Netlify):** mantenerlo como archivo o configurar redirección 301 hacia `https://gianspinali.com`.
- [ ] **Limpieza de archivos locales heredados:** decidir si borrar `CNAME`, `index.legacy.html` y `cv-2020.backup.pdf` cuando ya no se necesiten como respaldo.
