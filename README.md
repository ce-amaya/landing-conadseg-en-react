# CONADSEG Ltda. — Landing page

Manual técnico del sitio de **CONADSEG Ltda. · Consultorías Administrativas y Servicios Empresariales**. Explica qué contiene el repositorio, cómo se configura desde JSON y cómo trabajar en él sin romper nada.

---

## 1. Resumen del proyecto

### Propósito

Landing page de una sola página (SPA) que presenta los servicios de CONADSEG, su enfoque y su propuesta de valor. Su objetivo de conversión es que el visitante abra el **formulario de contacto** (modal) y envíe sus datos.

### Stack

| Pieza | Paquete / versión declarada | Uso |
| --- | --- | --- |
| UI | `react` `^19`, `react-dom` `^19` | Componentes |
| Build / dev server | `vite` `^8.4.6` + `@vitejs/plugin-react` `^6.4.0` | Servidor de desarrollo y compilación |
| Estilos | `tailwindcss` `^4.3.3` + `@tailwindcss/vite` `^4.3.5` | Tailwind v4 (sin `tailwind.config.js`; el tema vive en `src/index.css`) |
| Tipado | `typescript` `5.7.3`, `@types/react`, `@types/react-dom` | Modo `strict` |
| Íconos | `lucide-react` `^1.16.0` | Flechas, menú, cerrar, correo, descarga, etc. |
| Utilidades de clases | `clsx` `^2.1.1`, `tailwind-merge` `^3.3.1` | Helper `cn()` |
| Gestor de paquetes | `pnpm` (campo `packageManager` en `package.json`) | Instalación y scripts |

No hay backend, base de datos, router ni variables de entorno obligatorias.

### Enfoque: configuración basada en JSON

Todo lo que cambia con frecuencia está fuera de los componentes, en tres archivos de `src/config/`:

| Archivo | Contiene |
| --- | --- |
| `theme.config.json` | Paleta de colores y radio de bordes |
| `site.config.json` | Datos de la empresa, contacto, navegación, redes, brochure, enlaces legales y destino del formulario |
| `content.config.json` | Todos los textos visibles de cada sección y del formulario |

Los componentes **solo leen** estos archivos. Para cambiar colores, textos, servicios o datos de contacto no es necesario tocar ningún `.tsx`.

---

## 2. Estructura de carpetas y archivos

```
.
├── index.html                  # HTML base: <title>, meta description, theme-color, favicon y Google Fonts
├── package.json                # Dependencias y scripts (dev, build, preview, typecheck)
├── pnpm-lock.yaml              # Lockfile de pnpm (no editar a mano)
├── pnpm-workspace.yaml         # Ajustes de pnpm heredados de la plantilla inicial
├── tsconfig.json               # TypeScript strict, resolveJsonModule, tipos de vite/client
├── vite.config.ts              # Plugins React + Tailwind; servidor en puerto 3000
├── .gitignore
├── public/                     # Archivos estáticos servidos desde la raíz "/"
│   ├── icon.svg                # Favicon (referenciado en index.html)
│   └── apple-icon.png, icon-dark-32x32.png, icon-light-32x32.png,
│       placeholder-logo.png, placeholder-logo.svg, placeholder-user.jpg,
│       placeholder.jpg, placeholder.svg   # Restos de la plantilla; hoy no se usan
└── src/
    ├── main.tsx                # Punto de entrada: importa CSS, aplica el tema y monta <App />
    ├── App.tsx                 # Orden de las secciones de la página
    ├── index.css               # Tailwind, tokens de tema (fallback), estilos base y utilidades propias
    ├── config/
    │   ├── theme.config.json
    │   ├── site.config.json
    │   └── content.config.json
    ├── lib/
    │   ├── config.ts           # Importa site/content y exporta sus tipos
    │   ├── theme.ts            # applyTheme(): JSON de tema → variables CSS
    │   └── cn.ts               # cn(): combina clases con clsx + tailwind-merge
    └── components/
        ├── ui/
        │   ├── Button.tsx      # Botón con variantes + helper buttonClasses()
        │   ├── Container.tsx   # Contenedor centrado (max-w-7xl) con padding lateral
        │   └── BrandMark.tsx   # Logo (imagen) o wordmark de texto
        ├── layout/
        │   ├── Navbar.tsx      # Cabecera fija, menú de escritorio y móvil, botón de contacto
        │   └── Footer.tsx      # Pie con datos de contacto, redes, servicios y aviso legal
        ├── sections/
        │   ├── Hero.tsx
        │   ├── NoticeBand.tsx
        │   ├── Services.tsx
        │   ├── Experience.tsx
        │   ├── ValueProposition.tsx
        │   ├── ExecutiveSummary.tsx
        │   ├── Regulations.tsx
        │   └── FinalCta.tsx
        └── contact/
            ├── ContactModalProvider.tsx  # Contexto + hook useContactModal()
            ├── ContactModal.tsx          # <dialog> nativo que envuelve el formulario
            ├── ContactForm.tsx           # Formulario con estados idle/submitting/success/error
            ├── FormField.tsx             # Etiqueta + campo + mensaje de error; fieldClasses()
            ├── validation.ts             # Tipos ContactValues/ContactErrors y validateContact()
            └── submitContact.ts          # Envío a endpoint o fallback mailto
```

### Archivos raíz

- **`index.html`**: `lang="es"`, `<title>` y `<meta name="description">` (SEO; son estáticos, **no** salen del JSON), `<meta name="theme-color">` (valor inicial, luego lo sobrescribe `applyTheme`), favicon `/icon.svg` y carga de las fuentes **Archivo** (500–800) e **Inter** (400–600) desde Google Fonts.
- **`vite.config.ts`**: plugins `react()` y `tailwindcss()`. Servidor con `host: true`, `port: 3000`, `strictPort: true` (si el puerto está ocupado, falla en lugar de cambiar de puerto) y `allowedHosts: true`.
- **`tsconfig.json`**: `strict`, `noUnusedLocals`, `noUnusedParameters`, `resolveJsonModule` (permite `import x from './x.json'` con tipos inferidos). Incluye `src` y `vite.config.ts`.
- **`pnpm-workspace.yaml`** y la entrada `/.next/` del `.gitignore` son restos de la plantilla Next.js original; no afectan el build de Vite.

### `src/` — núcleo

- **`main.tsx`**: importa `./index.css`, ejecuta `applyTheme()` **antes** de renderizar y monta `<App />` en `#root` dentro de `StrictMode`.
- **`App.tsx`**: envuelve todo en `<ContactModalProvider>` y define el orden: `Navbar` → `<main>` (`Hero`, `NoticeBand`, `Services`, `Experience`, `ValueProposition`, `ExecutiveSummary`, `Regulations`, `FinalCta`) → `Footer`.
- **`index.css`**:
  - `@import 'tailwindcss'`.
  - Bloque `@theme` con los **valores de respaldo** de cada color (`--color-*`), `--radius-brand` y las fuentes `--font-sans` (Inter) y `--font-heading` (Archivo). Tailwind genera las clases (`bg-primary`, `text-text-muted`, `rounded-brand`, `font-heading`…) a partir de estas variables.
  - `@layer base`: scroll suave con `scroll-padding-top: 5rem` (compensa la cabecera fija), fondo y fuente del `body`, `font-heading` para `h1`–`h3`, fondo del backdrop del `<dialog>` y soporte de `prefers-reduced-motion`.
  - `@utility eyebrow`: estilo de las etiquetas pequeñas en mayúsculas.
  - `@keyframes rise` + `@utility animate-rise`: animación de entrada del Hero.

### `src/lib/` — utilidades

- **`config.ts`**: `export { site, content }` y los tipos `SiteConfig` / `ContentConfig` (inferidos con `typeof`). Es el **único** punto por el que los componentes leen `site.config.json` y `content.config.json`.
- **`theme.ts`**: `applyTheme(root = document.documentElement)`. Recorre `theme.config.json → colors`, convierte cada llave de camelCase a kebab-case y escribe `--color-<llave>` en `:root`; escribe `--radius-brand` desde `radius`; y actualiza `<meta name="theme-color">` con `colors.primary`.
- **`cn.ts`**: `cn(...inputs)` = `twMerge(clsx(inputs))`. Úsalo para combinar clases condicionales sin conflictos de Tailwind.

### `src/components/ui/`

- **`Button.tsx`**: variantes `primary` (fondo de marca), `outline` (borde) e `inverse` (fondo claro sobre secciones de color). Exporta también `buttonClasses(variant, className)` para dar estilo de botón a un `<a>` (lo usa el CTA secundario del Hero). `type` por defecto `"button"`.
- **`Container.tsx`**: `div` con `mx-auto w-full max-w-7xl px-5 md:px-8`. Úsalo en cada sección nueva.
- **`BrandMark.tsx`**: si `site.logo.src` tiene valor, muestra `<img>` con `site.logo.alt`; si está vacío, muestra el wordmark `site.company.shortName` + " Ltda." y debajo `site.company.descriptor`. Prop `tone`: `"light"` (fondos claros) o `"dark"` (footer).

### `src/components/layout/`

- **`Navbar.tsx`**: cabecera `sticky`. Enlaces desde `site.navigation`; botón `content.navbar.ctaLabel` que abre el modal; menú móvil (debajo de `lg`) con `aria-expanded` y etiquetas `menuOpenLabel` / `menuCloseLabel`. El logo enlaza a `#inicio`.
- **`Footer.tsx`**: `id="contacto"`. Tres columnas: marca + `tagline` + dirección; contacto (`email`, `phone`, `hours`) + redes (`site.social`); lista de servicios (tomada de `content.services.items`) + enlace de brochure (solo si `site.brochure.href` tiene valor). Franja inferior con © año actual, `legalLine`, `rightsLabel` y enlace de privacidad.

### `src/components/sections/`

| Componente | `id` del ancla | Lee de `content.config.json` | Lee de `site.config.json` |
| --- | --- | --- | --- |
| `Hero.tsx` | `inicio` | `hero` | — |
| `NoticeBand.tsx` | — | `notice` | — |
| `Services.tsx` | `servicios` | `services` | — |
| `Experience.tsx` | `experiencia` | `experience` | — |
| `ValueProposition.tsx` | `propuesta` | `valueProposition` | — |
| `ExecutiveSummary.tsx` | — | `summary` | `brochure`, `contact.email` |
| `Regulations.tsx` | `normatividad` | `regulations` | — |
| `FinalCta.tsx` | — | `finalCta` | — |

`Hero`, `Services` y `FinalCta` abren el modal de contacto con `useContactModal()`.

### `src/components/contact/`

- **`ContactModalProvider.tsx`**: crea un `ref` al `<dialog>`, expone `openContact()` (llama a `showModal()`) mediante contexto y renderiza `<ContactModal />` una sola vez. `useContactModal()` lanza error si se usa fuera del provider.
- **`ContactModal.tsx`**: `<dialog>` nativo (foco atrapado y cierre con `Esc` gratis). Se cierra con el botón X (`<form method="dialog">`) o haciendo clic en el fondo. Textos: `title`, `description`, `closeLabel`.
- **`ContactForm.tsx`**: campos `name`, `company`, `email`, `phone`, `service`, `message`, `consent`. Las opciones del select son las `label` de `content.services.items` + `fields.service.otherOption`. Valida al enviar, enfoca el primer campo con error y muestra estado de éxito (mensaje distinto si se usó `mailto`) o de error.
- **`FormField.tsx`**: `label` asociado por `id`, el control y el error con `id="<id>-error"` (referenciado por `aria-describedby`). `fieldClasses(hasError)` da el estilo de input.
- **`validation.ts`**: reglas — `name` obligatorio; `email` obligatorio y con formato válido; `phone` opcional pero, si se llena, debe cumplir el patrón; `service` obligatorio; `message` mínimo 10 caracteres; `consent` obligatorio. Los textos de error salen de `content.contactForm.errors`.
- **`submitContact.ts`**: si `site.contactForm.endpoint` tiene valor, hace `POST` con JSON de todos los campos y devuelve `"sent"`; si responde con error, lanza excepción. Si está vacío, abre el cliente de correo (`mailto:` a `site.contact.email`) con asunto `"<subjectPrefix> · <servicio>"` y el cuerpo armado, y devuelve `"mailto"`.

---

## 3. Guía de configuración desde JSON

> Tras guardar un JSON, Vite recarga la página automáticamente en modo desarrollo. JSON no admite comentarios ni comas finales.

### 3.1 Colores y tema — `src/config/theme.config.json`

Cada llave de `colors` se convierte en una variable CSS `--color-<llave-en-kebab-case>` y en clases de Tailwind:

| Llave JSON | Variable CSS | Clases de ejemplo | Dónde se ve |
| --- | --- | --- | --- |
| `primary` | `--color-primary` | `bg-primary`, `text-primary`, `border-primary` | Botones, eyebrows, acentos, banda de CTA final, `theme-color` del navegador |
| `primaryHover` | `--color-primary-hover` | `hover:bg-primary-hover` | Hover de botones y enlaces primarios |
| `onPrimary` | `--color-on-primary` | `text-on-primary` | Texto sobre fondo `primary` |
| `surface` | `--color-surface` | `bg-surface` | Fondo principal, tarjetas, modal |
| `surfaceAlt` | `--color-surface-alt` | `bg-surface-alt` | Banda de aviso, Experiencia, Resumen |
| `darkSection` | `--color-dark-section` | `bg-dark-section` | Propuesta de valor, Normatividad, Footer, etiquetas de servicios, backdrop del modal |
| `textPrimary` | `--color-text-primary` | `text-text-primary` | Texto principal |
| `textMuted` | `--color-text-muted` | `text-text-muted` | Texto secundario |
| `border` | `--color-border` | `border-border` | Bordes en fondos claros |
| `textOnDark` | `--color-text-on-dark` | `text-text-on-dark` | Texto en secciones oscuras |
| `textOnDarkMuted` | `--color-text-on-dark-muted` | `text-text-on-dark-muted` | Texto secundario en secciones oscuras |
| `accentOnDark` | `--color-accent-on-dark` | `text-accent-on-dark` | Acentos en secciones oscuras |
| `borderOnDark` | `--color-border-on-dark` | `border-border-on-dark` | Bordes en secciones oscuras |

Llave adicional:

| Llave JSON | Variable CSS | Clase | Uso |
| --- | --- | --- | --- |
| `radius` | `--radius-brand` | `rounded-brand` | Esquinas de botones, tarjetas, inputs y modal (hoy `0.125rem`) |

**Para cambiar un color**: edita solo el valor hexadecimal en `theme.config.json`. No hace falta tocar componentes.

**Recomendado**: actualiza también el valor de respaldo equivalente en el bloque `@theme` de `src/index.css` y el `<meta name="theme-color">` de `index.html`. Así el primer pintado (antes de que corra JS) ya usa el color correcto y no hay parpadeo.

**Para agregar un color nuevo** (p. ej. `success`):
1. Agrega `"success": "#1F8A4C"` en `colors` de `theme.config.json`.
2. Agrega `--color-success: #1f8a4c;` dentro de `@theme` en `src/index.css`. **Este paso es obligatorio**: Tailwind v4 solo genera clases (`bg-success`, `text-success`) para variables declaradas en `@theme`.
3. Úsalo en componentes con `bg-success`, `text-success`, etc.

**Fuentes**: no están en JSON. Se cambian en dos lugares: la URL de Google Fonts en `index.html` y las variables `--font-sans` / `--font-heading` en `src/index.css`.

**Contraste**: los pares `primary`/`onPrimary`, `surface`/`textPrimary` y `darkSection`/`textOnDark` deben mantener contraste legible (WCAG AA ≥ 4.5:1 para texto normal).

### 3.2 Empresa, contacto y enlaces — `src/config/site.config.json`

**`company`**

| Llave | Se usa en |
| --- | --- |
| `name` | `aria-label` del logo en la Navbar ("CONADSEG Ltda. — inicio") |
| `shortName` | Wordmark de `BrandMark` (se le añade " Ltda.") |
| `descriptor` | Línea pequeña debajo del wordmark (oculta en móvil) |
| `tagline` | Frase del Footer |
| `legalLine` | Línea de copyright del Footer |

**`logo`**

| Llave | Uso |
| --- | --- |
| `src` | Ruta de la imagen del logo. Vacío (`""`) = wordmark de texto. Para usar una imagen, colócala en `public/` y escribe p. ej. `"/logo.svg"` |
| `alt` | Texto alternativo de la imagen del logo |

**`contact`**

| Llave | Uso |
| --- | --- |
| `email` | Footer (`mailto:`), destino del fallback del formulario y del botón de Resumen cuando no hay brochure |
| `phone` | Texto visible del teléfono en el Footer |
| `phoneHref` | Enlace del teléfono (formato `tel:+57...` sin espacios) |
| `whatsappHref` | Declarado pero **no usado** actualmente por ningún componente. El enlace de WhatsApp visible sale de `social` |
| `address`, `city`, `country` | Bloque `<address>` del Footer |
| `hours` | Horario en el Footer |

**`contactForm`**

| Llave | Uso |
| --- | --- |
| `endpoint` | URL que recibe un `POST` JSON con `{ name, company, email, phone, service, message, consent }`. Vacío = se abre el cliente de correo del visitante |
| `subjectPrefix` | Inicio del asunto del correo en modo `mailto` |

**`navigation`**: arreglo de `{ "label", "href" }`. Cada `href` debe apuntar a un `id` existente: `#inicio`, `#servicios`, `#experiencia`, `#propuesta`, `#normatividad`, `#contacto`. El `href` se usa como `key` de React, así que no lo repitas.

**`social`**: arreglo de `{ "label", "href" }` que se muestra como botones en el Footer (abren en pestaña nueva). Hoy `LinkedIn` y `Facebook` tienen `"#"`: reemplázalos por las URLs reales. `label` se usa como `key`.

**`brochure`**

| Llave | Uso |
| --- | --- |
| `label` | Título de la tarjeta de la sección Resumen y asunto del correo si no hay archivo |
| `meta` | Texto pequeño bajo el título, **solo** cuando `href` tiene valor |
| `href` | Ruta del PDF (p. ej. coloca `public/conadseg-portafolio.pdf` y escribe `"/conadseg-portafolio.pdf"`). Vacío = la tarjeta abre un correo y muestra `content.summary.unavailableLabel`; además el enlace de descarga del Footer se oculta |

**`legal`**: `privacyLabel` (texto del enlace) y `privacyHref` (URL de la política de tratamiento de datos). Aparece en el Footer y en la casilla de consentimiento del formulario. Hoy es `"#"`: reemplázala por la URL real antes de publicar (requisito de la Ley 1581 de 2012).

### 3.3 Textos y secciones — `src/config/content.config.json`

| Bloque | Llaves | Componente |
| --- | --- | --- |
| `navbar` | `ctaLabel`, `menuOpenLabel`, `menuCloseLabel` | `Navbar` |
| `hero` | `eyebrow`, `titleLead`, `titleHighlight` (segunda línea en color primario), `description`, `primaryCta` (abre modal), `secondaryCta`, `secondaryHref` | `Hero` |
| `notice` | `label`, `text`, `linkLabel`, `linkHref` | `NoticeBand` |
| `services` | `title`, `linkLabel`, `items[]` → `{ label, description }` | `Services` (y también `Footer` y el select del formulario) |
| `experience` | `eyebrow`, `title`, `sectors[]` → `{ category, name, detail }`, `approaches[]` → `{ label, title, description }`, `footnote` | `Experience` |
| `valueProposition` | `eyebrow`, `title`, `description`, `items[]` → `{ title, description }` | `ValueProposition` (la numeración 01, 02… es automática) |
| `summary` | `title`, `description`, `unavailableLabel` | `ExecutiveSummary` |
| `regulations` | `eyebrow`, `groups[]` → `{ label, tags[] }`, `textLead`, `textHighlight`, `textTail` | `Regulations` (la frase final se arma como `textLead` + **`textHighlight`** + " — " + `textTail`) |
| `finalCta` | `titleLead`, `titleTail`, `description`, `ctaLabel` | `FinalCta` |
| `contactForm` | ver abajo | `ContactModal`, `ContactForm`, `validation.ts` |
| `footer` | `contactTitle`, `servicesTitle`, `brochureLabel`, `rightsLabel` | `Footer` |

**`contactForm`** en detalle:

- Generales: `title`, `description`, `closeLabel`, `submitLabel`, `submittingLabel`, `successTitle`, `successMessage`, `mailtoSuccessMessage`, `errorMessage`, `resetLabel`.
- `fields`: `name`, `company`, `email`, `phone`, `message` → `{ label, placeholder }`; `service` → `{ label, placeholder, otherOption }`; `consent` → `{ label }`.
- `errors`: `required`, `email`, `phone`, `messageLength`, `consent`.

### 3.4 Agregar, quitar o editar un servicio

Edita `content.services.items` en `content.config.json`:

```json
{
  "label": "Revisoría fiscal",
  "description": "Texto breve del servicio."
}
```

Un solo cambio actualiza automáticamente **tres lugares**: la tarjeta en la sección Servicios, la lista del Footer y las opciones del select del formulario.

- `label` debe ser **único** (se usa como `key` de React y como valor del select).
- La cuadrícula está pensada para 5 tarjetas en escritorio (`lg:grid-cols-5`). Con 6 o más, las tarjetas pasan a una segunda fila; si quieres otra distribución, ajusta esa clase en `Services.tsx`.

Lo mismo aplica a `experience.sectors` (también `lg:grid-cols-5`, `key` = `name`), `experience.approaches` (`key` = `title`), `valueProposition.items` (`key` = `title`) y `regulations.groups[].tags` (`key` = el propio texto): mantén los valores únicos.

---

## 4. Arquitectura de componentes

### Flujo de datos

```
theme.config.json ──► lib/theme.ts → applyTheme() ──► variables CSS en :root ──► clases Tailwind (bg-primary, rounded-brand…)
                                         ▲
                                   main.tsx (antes del render)

site.config.json ────┐
                     ├──► lib/config.ts → export { site, content } ──► import en cada componente
content.config.json ─┘
```

1. `main.tsx` llama a `applyTheme()`, que sobrescribe en `:root` los valores de respaldo de `index.css` con los de `theme.config.json`.
2. Los componentes importan `site` y/o `content` desde `src/lib/config.ts` (nunca el JSON directamente) y suelen tomar su bloque en una constante: `const copy = content.hero`.
3. Los datos son estáticos: se incluyen en el bundle al compilar. No hay fetch, estado global ni props de datos entre secciones.
4. El único estado compartido es la apertura del modal: `ContactModalProvider` (en `App.tsx`) expone `openContact()` y cualquier componente lo obtiene con `useContactModal()`.

### Jerarquía

```
<ContactModalProvider>            ← provee openContact(); renderiza <ContactModal> una vez
  <Navbar />                      ← site.navigation, content.navbar → openContact()
  <main>
    <Hero />                      ← content.hero → openContact()
    <NoticeBand />                ← content.notice
    <Services />                  ← content.services → openContact()
    <Experience />                ← content.experience
    <ValueProposition />          ← content.valueProposition
    <ExecutiveSummary />          ← content.summary, site.brochure, site.contact.email
    <Regulations />               ← content.regulations
    <FinalCta />                  ← content.finalCta → openContact()
  </main>
  <Footer />                      ← site.*, content.footer, content.services.items
  <ContactModal>                  ← content.contactForm
    <ContactForm>                 ← content.contactForm, content.services.items, site.legal
      validation.ts               ← content.contactForm.errors
      submitContact.ts            ← site.contactForm, site.contact.email
```

### Tipado como red de seguridad

`SiteConfig` y `ContentConfig` se infieren del JSON. Si borras o renombras una llave que un componente usa, `pnpm typecheck` (y `pnpm build`) falla indicando el archivo y la línea. Agregar llaves nuevas no rompe nada.

### Accesibilidad incorporada

Landmarks semánticos (`header`, `nav`, `main`, `section` con `aria-labelledby`, `aside`, `footer`, `address`), modal con `<dialog>` nativo, errores de formulario vinculados con `aria-invalid` / `aria-describedby`, etiquetas `sr-only` en botones de solo ícono, íconos decorativos con `aria-hidden` y respeto de `prefers-reduced-motion`. Mantén estos patrones al crear componentes nuevos.

---

## 5. Instrucciones de trabajo en local

### Requisitos

- Node.js 20.19+ o 22.12+ (requerido por Vite 8).
- pnpm (`corepack enable` activa la versión declarada en `packageManager`).

### Comandos

```bash
pnpm install        # Instala dependencias
pnpm dev            # Servidor de desarrollo en http://localhost:3000
pnpm typecheck      # Solo revisa tipos (tsc --noEmit)
pnpm build          # tsc --noEmit && vite build → genera dist/
pnpm preview        # Sirve dist/ localmente para revisar el build de producción
```

### Despliegue

Es un sitio estático. En Vercel (o cualquier hosting estático): comando de build `pnpm build`, directorio de salida `dist`.

### Errores comunes

| Síntoma | Causa probable | Solución |
| --- | --- | --- |
| `Port 3000 is already in use` | `strictPort: true` en `vite.config.ts` | Cierra el otro proceso o ejecuta `pnpm dev --port 3001` |
| Pantalla en blanco + error de parseo JSON en consola/terminal | Coma final, comillas simples o comentario en un `.json` | Corrige la sintaxis; valida el archivo en el editor |
| `Property 'x' does not exist on type…` al compilar | Se borró o renombró una llave del JSON que un componente usa | Restaura la llave o actualiza el componente |
| Un color nuevo no se aplica (`bg-mi-color` no hace nada) | Falta declararlo en `@theme` de `index.css` | Ver sección 3.1, paso 2 |
| Parpadeo de color al cargar | Valores de respaldo en `index.css` / `index.html` distintos del JSON | Sincroniza los tres valores |
| Al enviar el formulario no pasa nada | Sin `endpoint`, se usa `mailto:` y el visitante no tiene cliente de correo configurado | Configura `site.contactForm.endpoint` |
| El formulario muestra `errorMessage` | El endpoint respondió con código ≠ 2xx, o bloqueó la petición por CORS | Revisa la pestaña Network; el endpoint debe aceptar `POST` JSON desde el dominio del sitio |
| Un enlace del menú no hace scroll | El `href` no coincide con ningún `id` | Usa uno de los `id` listados en la sección 3.2 |
| Logo roto | `logo.src` apunta a un archivo que no está en `public/` | Coloca el archivo en `public/` y usa ruta con `/` inicial |

---

## 6. Checklist para futuros cambios o mantenimiento

### Antes de editar contenido

- [ ] ¿El cambio es de texto, dato o color? Hazlo en `src/config/*.json`, no en el componente.
- [ ] JSON válido: sin comas finales, sin comentarios, comillas dobles.
- [ ] Valores de arreglos únicos (`services.items[].label`, `navigation[].href`, `social[].label`, etc.).
- [ ] Al cambiar un color, sincroniza `theme.config.json`, `@theme` en `index.css` y, si es `primary`, el `theme-color` de `index.html`.
- [ ] Verifica el contraste de los pares de color.

### Antes de modificar un componente

- [ ] Ubica qué llaves de JSON consume (tabla de la sección 2) y si otros componentes usan las mismas (p. ej. `services.items` lo usan `Services`, `Footer` y `ContactForm`).
- [ ] No pongas textos fijos en el `.tsx`: agrégalos al JSON.
- [ ] Usa solo clases de tokens (`bg-surface`, `text-text-primary`, `rounded-brand`…), no colores sueltos de Tailwind ni hexadecimales.
- [ ] Combina clases con `cn()` cuando haya condicionales.
- [ ] Reutiliza `Button` / `buttonClasses` y `Container`.
- [ ] Conserva atributos de accesibilidad (`aria-*`, `sr-only`, `alt`, etiquetas de formulario).

### Para agregar una sección nueva

1. [ ] Agrega su bloque de textos en `content.config.json` (p. ej. `"testimonials": { ... }`).
2. [ ] Crea `src/components/sections/<Nombre>.tsx` siguiendo el patrón: `import { content } from '../../lib/config'`, `const copy = content.<bloque>`, `<section id="..." aria-labelledby="...">` + `<Container>`.
3. [ ] Impórtala y ubícala en el orden deseado dentro de `<main>` en `src/App.tsx`.
4. [ ] Si debe aparecer en el menú, agrega `{ "label", "href": "#<id>" }` a `site.navigation`.
5. [ ] Si necesita abrir el formulario, usa `const { openContact } = useContactModal()`.

### Para agregar un servicio

- [ ] Solo edita `content.services.items` (sección 3.4). Revisa la cuadrícula si superas 5.

### Antes de publicar

- [ ] `pnpm typecheck` y `pnpm build` sin errores.
- [ ] Revisa en móvil y escritorio con `pnpm preview`.
- [ ] Reemplaza datos provisionales: `contact.phone` / `phoneHref` / `whatsappHref` (`+57 300 000 0000`), `contact.address` ("Dirección por confirmar"), `social` con `"#"`, `legal.privacyHref` (`"#"`), `brochure.href`.
- [ ] Define `contactForm.endpoint` si quieres recibir solicitudes sin depender del cliente de correo del visitante.
- [ ] Actualiza `<title>` y `<meta name="description">` en `index.html` si cambió el posicionamiento.
- [ ] Opcional: elimina los archivos `placeholder-*`, `apple-icon.png` e `icon-*-32x32.png` de `public/` si no los vas a usar.
