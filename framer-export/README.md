# Framer Export: Contora® (`IcdXZWFWoyHLDgm7xAbF`)

Pulled from Framer project **Contora® - company business website (copy)** (`IcdXZWFWoyHLDgm7xAbF`, branch `main`) via Framer MCP.

Existing app files (`src/`, `index.html`, `package.json`, etc.) were left untouched.

## Directory Structure

```text
framer-export/
├── project.json          # Project metadata, fonts (Switzer, Raleway, Geist Mono), component/code index
├── assets.json           # 29 unique media asset references (25 images, 4 videos) with derived URLs
├── code/                 # Exact source of the 4 Framer React/code files
│   ├── FluidmaskReveal.tsx
│   ├── QuickRetureControl.tsx
│   ├── SmoothScroll.tsx
│   └── SwissMotion.tsx
├── tokens/               # Design tokens
│   ├── colors.json       # 46 color style tokens
│   ├── tokens.css        # CSS custom properties generated from colors.json
│   ├── text-styles.json  # 24 text style presets
│   ├── link-styles.json  # 2 link style presets
│   ├── blockquote-styles.json
│   └── inline-code-styles.json
├── cms/                  # 5 CMS collections (22 items total), fully serialized
│   ├── projects.json     # 5 items
│   ├── services.json     # 3 items
│   ├── process-steps.json# 4 items
│   ├── testimonials.json # 3 items
│   └── faqs.json         # 7 items
├── templates/            # 2 layout templates (all breakpoints, zero truncation)
│   ├── main-landing.json
│   └── subpages.json
├── components/           # 11 canvas components (all variants, zero truncation)
│   ├── button.json
│   ├── cta.json
│   ├── faq-item.json
│   ├── header.json
│   ├── process-step.json
│   ├── project-card.json
│   ├── section-header.json
│   ├── service-row.json
│   ├── submit.json
│   ├── testimonial.json
│   └── value-card.json
└── pages/                # 11 web pages (all breakpoints: Desktop, Tablet, Phone, zero truncation)
    ├── home.json         # / (also includes off-canvas Help frame)
    ├── work.json         # /work
    ├── project.json      # /work/:sIY_5gtVi
    ├── about.json        # /about
    ├── services.json     # /services
    ├── service.json      # /services/:I9ILCvo8_
    ├── process.json      # /process
    ├── contact.json      # /contact
    ├── privacy.json      # /privacy
    ├── terms.json        # /terms
    └── 404.json          # /404
```

## Notes

- **Framer code files (`code/*.tsx`)** import Framer-specific APIs (`framer` package: `addPropertyControls`, `ControlType`, `RenderTarget`, `useIsStaticRenderer`) and CDN imports (`https://esm.sh/lenis@1.1.18` in `SmoothScroll.tsx`). They are exact exports from Framer and will need Framer shims or small refactors before importing directly into this Vite/React app.
- **Media assets (`assets.json`)** list `data:framer/asset-reference,...` IDs mapped to standard `https://framerusercontent.com/images/...` (images) and `https://framerusercontent.com/assets/...` (videos) URLs; raw binary media was not downloaded.
- **Site shader**: The project references the Framer shader `liquid-gradient` (`id: QEytd7xyjUsL7yuVUzSs`).
