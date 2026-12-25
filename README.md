# BENGU CONSTRUCTIONS

A bilingual construction and renovation website based on the original HTML. Built with Astro 5, React 19, and Tailwind CSS 4.


## Customization

- `src/data/content.json`: All website content in Greek and English.
- `src/data/site.js`: Phone number and WhatsApp links.
- `src/components/`: React components for website sections and navigation, with a shared Astro composition.
- `src/styles/global.css`: Tailwind CSS, colors, and global styles.
- `public/images/logo.webp`: The original company logo, extracted from the left side of the provided image.
- `public/images/brand-original.webp`: The original, unmodified branding image.
- `src/pages/`: Routes for both language versions.

## Testing and Validation

The project is designed for static site generation, with React hydration applied only to the navigation menu.

All source files and links were statically validated. However, npm dependency installation and the production build were not executed in the original development environment due to restricted access to the npm registry.

Run the commands provided above locally to complete the final validation.

The initial `npm install` requires an internet connection and generates the `package-lock.json` file.
