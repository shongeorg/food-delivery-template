# Base Template - Project Context

## Project Overview

A vanilla JavaScript/CSS website template featuring a modern, responsive design with a **dark/light theme toggle**. The template demonstrates a clean multi-page site structure with a drone product showcase theme (DJI Mavic 3D).

### Key Features

- **Theme System**: Automatic theme detection (prefers-color-scheme) with manual toggle and localStorage persistence
- **Responsive Navigation**: Desktop menu + mobile burger menu
- **CSS Architecture**: Layered CSS with `@layer` for proper cascade control
- **Multi-page Structure**: Home, About, and Login pages with shared layout

## Tech Stack

| Category        | Technology                                  |
| --------------- | ------------------------------------------- |
| Language        | Vanilla JavaScript (ES Modules)             |
| Styling         | CSS3 with Custom Properties (CSS Variables) |
| Dev Server      | live-server                                 |
| Package Manager | npm                                         |

## Project Structure

```
base-template/
├── index.html              # Home page (product showcase)
├── index.js                # Main entry point (theme toggle, burger menu)
├── package.json            # Dependencies and scripts
├── modules/
│   └── theme.js            # Theme management (applyTheme, toggleTheme)
├── style/
│   ├── index.css           # Main stylesheet with @layer imports
│   ├── utils/              # Base utilities (reset, vars, theme, media)
│   ├── components/         # Reusable components (nav, header, footer, section)
│   └── blocks/             # Page sections (hero, features, slider, cta)
├── about/
│   └── index.html          # About page
├── login/
│   └── index.html          # Login page
└── images/                 # Static assets (logo, hero covers)
```

## Building and Running

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Server runs on **http://localhost:3333** with live reload enabled.

## CSS Architecture

The stylesheet uses CSS Cascade Layers (`@layer`) for predictable specificity:

```
@layer utils, base, components, blocks;
```

### Layer Hierarchy

1. **utils** - Reset, CSS variables, theme definitions, media queries
2. **base** - Global body/html styles
3. **components** - Reusable UI components (nav, header, footer)
4. **blocks** - Page-specific sections (hero, features, slider, cta)

### CSS Variables

- **Spacing**: `--space-1` to `--space-80` (1/16rem increments)
- **Colors**: Semantic variables (`--primary`, `--danger`, etc.)
- **Theme-aware**: `--body-bg`, `--body-color`, `--link-color`

## JavaScript Modules

### `index.js` (Main Entry)

- Initializes theme toggle buttons
- Handles burger menu toggle
- Imports from `modules/theme.js`

### `modules/theme.js`

- `applyTheme()` - Applies saved or system-preferred theme on load
- `toggleTheme()` - Switches between dark/light themes
- Uses `data-theme` attribute on `<html>` element
- Persists to `localStorage`

## Development Conventions

### Code Style

- **JavaScript**: ES Modules, arrow functions, optional chaining (`?.`)
- **CSS**: BEM-like naming, CSS custom properties for theming
- **HTML**: Semantic structure with data attributes for state

### Theme Implementation

Theme toggle uses `data-theme` attribute with CSS variable overrides:

```css
[data-theme="dark"] {
  --body-bg: #272b30;
  --body-color: #c8c8c8;
}
```

### Page Structure Pattern

All pages share:

- Common `<head>` with inline theme initialization script
- Shared header/navigation component
- Page-specific `<main>` content
- Common footer

## Extending the Template

### Adding a New Page

1. Create folder with `index.html`
2. Copy header/footer structure from existing pages
3. Update navigation active states
4. Add page-specific styles in `style/blocks/`

### Adding New CSS Components

1. Create file in `style/components/` or `style/blocks/`
2. Import in corresponding `index.css`
3. Assign to appropriate `@layer`

### Adding New Theme Colors

1. Define in `style/utils/vars.css` under `:root`
2. Add dark theme override in `style/utils/theme.css`

qwen --resume 8c6bb99e-3efa-4557-b0fc-0ac227f4af76
qwen --resume 8c6bb99e-3efa-4557-b0fc-0ac227f4af76
