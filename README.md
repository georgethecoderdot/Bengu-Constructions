# BENGU CONSTRUCTIONS

A bilingual construction and renovation website based on the original HTML. Built with Astro 5, React 19, and Tailwind CSS 4.

## Getting Started

1. Install Node.js 22 LTS (or a newer compatible LTS version) from https://nodejs.org/.
2. Extract the ZIP file and open the `bengu-constructions` folder in Visual Studio Code.
3. Open Terminal → New Terminal and run:

```bash
npm install
npm run dev
```

4. Open http://localhost:4321/ in your browser. The Greek version is available at `/` and the English version at `/en/`.

## Production Build

```bash
npm run build
npm run preview
```

The static files are generated in the `dist/` directory. Upload its contents to the web root of your hosting provider, ensuring directory index support.

For deployment to a subdirectory, configure the `base` property in `astro.config.mjs` before building the project.

No database, backend, API keys, or `.env` file are required. Communication is handled through phone calls and WhatsApp rather than a contact form that stores user data.

## Customization

- `src/data/content.json`: All website content in Greek and English.
- `src/data/site.js`: Phone number and WhatsApp links.
- `src/components/`: React components for website sections and navigation, with a shared Astro composition.
- `src/styles/global.css`: Tailwind CSS, colors, and global styles.
- `public/images/logo.webp`: The original company logo, extracted from the left side of the provided image.
- `public/images/brand-original.webp`: The original, unmodified branding image.
- `src/pages/`: Routes for both language versions.

Before publishing, verify the phone number, WhatsApp availability, and service area (Thessaloniki and surrounding areas, as specified in the original HTML).

Once the final domain is available, add the `site` property to the Astro configuration and configure absolute canonical and Open Graph URLs if necessary.

## Testing and Validation

The project is designed for static site generation, with React hydration applied only to the navigation menu.

All source files and links were statically validated. However, npm dependency installation and the production build were not executed in the original development environment due to restricted access to the npm registry.

Run the commands provided above locally to complete the final validation.

The initial `npm install` requires an internet connection and generates the `package-lock.json` file.
