# Base Template

A modern vanilla JavaScript/CSS website template with dark/light theme support, responsive design, and PWA capabilities.

## Features

- 🌓 **Dark/Light Theme Toggle** - Automatic system preference detection with manual override and localStorage persistence
- 📱 **Responsive Design** - Mobile-first approach with burger menu for mobile devices
- 🚀 **PWA Ready** - Service worker and web manifest for offline support
- 🎨 **Modern CSS** - CSS Cascade Layers (`@layer`), Custom Properties, BEM-like naming
- 🧩 **Modular JavaScript** - ES Modules architecture
- ♿ **Accessible** - Semantic HTML and ARIA attributes
- 🔍 **SEO Optimized** - Meta tags and structured data

## Tech Stack

| Category | Technology |
|----------|------------|
| Language | Vanilla JavaScript (ES Modules) |
| Styling | CSS3 with Custom Properties |
| Testing | Playwright |
| Dev Server | live-server |
| Package Manager | npm |

## Project Structure

```
base-template/
├── index.html              # Home page
├── index.js                # Main entry point
├── package.json            # Dependencies and scripts
├── modules/
│   └── theme.js            # Theme management
├── style/
│   ├── index.css           # Main stylesheet
│   ├── utils/              # Base utilities
│   ├── components/         # Reusable components
│   └── blocks/             # Page sections
├── about/                  # About page
├── login/                  # Login page
├── cart/                   # Cart page
├── catalog/                # Catalog page
├── checkout/               # Checkout page
├── account/                # Account page
├── images/                 # Static assets
├── tests/                  # E2E tests
└── service-worker.js       # PWA service worker
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The development server runs on [http://localhost:3333](http://localhost:3333) with live reload.

### Available Scripts

```bash
npm run dev         # Start development server
npm test            # Run E2E tests
npm run test:ui     # Run tests with UI
npm run test:report # Show test report
```

## CSS Architecture

The stylesheet uses CSS Cascade Layers for predictable specificity:

```css
@layer utils, base, components, blocks;
```

### Layer Hierarchy

1. **utils** - Reset, CSS variables, theme definitions
2. **base** - Global body/html styles
3. **components** - Reusable UI components
4. **blocks** - Page-specific sections

## Theme System

Theme toggle uses `data-theme` attribute with CSS variables:

```css
[data-theme="dark"] {
  --body-bg: #272b30;
  --body-color: #c8c8c8;
}
```

Themes are persisted in `localStorage` and respect `prefers-color-scheme`.

## License

MIT
