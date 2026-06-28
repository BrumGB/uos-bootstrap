You are a senior frontend architect and design systems engineer.

I want you to help me create a simple Bootstrap-based design system / UI kit for University of Sheffield web apps.

The goal is to produce a versioned, compiled Bootstrap theme that other websites and web apps can include using a single CSS URL and optional JavaScript URL.

The consuming apps should be able to do this:

```html
<link rel="stylesheet" href="https://example.com/design-system/v1.0.0/app.min.css">
```

And, if they need Bootstrap interactive components:

```html
<script src="https://example.com/design-system/v1.0.0/app.bundle.min.js"></script>
```

The design system should be built on Bootstrap 5.3 or higher.

Before generating the implementation, research and inspect the current University of Sheffield public brand/design guidance and public-facing website styles. Use these as the visual source of truth where appropriate.

Specifically, extract and normalise:

1. Brand colours

   * Extract the University of Sheffield colour palette from the public brand/design system guidance.
   * Identify core colours, supporting colours, neutrals, text colours, background colours, link colours and state colours.
   * Convert these into Bootstrap Sass variables and CSS custom properties.
   * Map colours sensibly to Bootstrap tokens such as `$primary`, `$secondary`, `$success`, `$danger`, `$warning`, `$info`, `$body-color`, `$body-bg`, `$link-color`, `$border-color`, etc.
   * Do not blindly map colours just because Bootstrap has a matching variable. Choose mappings based on actual usage and accessibility.
   * Check colour contrast for text/background pairings and document any combinations that should not be used.

2. Typography

   * Extract the University of Sheffield font choices from the public brand/design system guidance.
   * Identify heading fonts, body fonts, fallback fonts and any web-safe/system fallbacks.
   * If the official font files are not publicly usable or licence-restricted, provide sensible fallback stacks.
   * Do not include or redistribute font files unless licensing explicitly allows it.
   * Normalise the typography into a consistent type scale.
   * Use a modular type scale, for example 1.125, 1.2 or another appropriate ratio.
   * Define font sizes for body text, small text, lead text, headings h1-h6, display headings and captions.
   * Define line heights, font weights, heading margins and responsive behaviour.
   * Map the type scale into Bootstrap variables such as `$font-size-base`, `$h1-font-size`, `$h2-font-size`, `$h3-font-size`, `$h4-font-size`, `$h5-font-size`, `$h6-font-size`, `$line-height-base`, `$headings-line-height`, `$headings-font-family`, `$font-family-sans-serif`, etc.
   * Use `clamp()` where appropriate for large headings, but keep body text predictable and accessible.

3. Bootstrap customisation

   * Use Bootstrap as the base.
   * Override Bootstrap using Sass variables, Sass maps and CSS custom properties where appropriate.
   * Compile everything into a single CSS file that includes Bootstrap and the custom University of Sheffield-style theme.
   * Provide an optional compiled JavaScript bundle for Bootstrap interactive components.
   * Do not require consuming apps to import Bootstrap separately.
   * Consuming apps should be able to use standard Bootstrap classes such as `.container`, `.row`, `.col`, `.btn`, `.card`, `.alert`, `.form-control`, `.navbar`, `.table`, `.badge`, `.accordion`, etc.

4. Documentation/usage site

   * Include a documentation site that explains how teams include the compiled CSS and optional JS.
   * The docs should include examples for:

     * getting started
     * CSS include
     * JavaScript include
     * typography
     * type scale
     * colours
     * colour contrast guidance
     * buttons
     * forms
     * alerts
     * cards
     * layout/grid
     * spacing utilities
     * tables
     * accessible usage guidance
   * The docs should not duplicate all Bootstrap documentation.
   * The docs should explain the approved University of Sheffield-style patterns for using Bootstrap classes.
   * Include “do” and “do not” guidance where useful.

5. Build setup

   * Use a modern build setup with Vite, Sass and npm scripts.
   * Generate minified CSS and JavaScript files.
   * Include sourcemaps for development.
   * Use versioned output paths, for example `/v1.0.0/app.min.css`.
   * Include a clear folder structure.

6. Required output
   Please produce:

   * Recommended project structure.
   * `package.json`.
   * Vite config.
   * Main Sass entry file.
   * Sass partial for colour tokens.
   * Sass partial for typography/type scale tokens.
   * Sass partial for Bootstrap variable overrides.
   * Example CSS custom properties.
   * Example JavaScript entry file.
   * Example generated usage documentation page.
   * Example component documentation for buttons and forms.
   * Recommended npm scripts.
   * Notes on deployment, versioning, CDN hosting and cache-busting.
   * Notes on accessibility and colour contrast testing.
   * Notes on font licensing and safe fallbacks.
   * Guidance on semantic versioning and avoiding breaking changes.

7. Design principles

   * Prioritise practical, production-ready simplicity.
   * Keep the system close enough to Bootstrap that developers can use it easily.
   * Add University of Sheffield visual identity through tokens and approved patterns.
   * Do not over-engineer it into a huge component framework.
   * Prefer maintainable Sass variables and CSS custom properties over large amounts of override CSS.
   * Avoid excessive `!important`.
   * Avoid requiring JavaScript for basic content styling.
   * Ensure the default output is accessible, responsive and usable across modern browsers.

Assume this is for internal organisational websites and web apps where teams want to include one CSS file and then use standard Bootstrap classes.

Also include guidance on which Bootstrap classes should be considered approved patterns, so teams do not freestyle too much and make every app look different.
