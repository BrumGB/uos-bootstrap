/**
 * University of Sheffield Design System — JavaScript Entry
 *
 * This file bundles Bootstrap's JavaScript components (including Popper).
 * Consuming apps include this file with a single <script> tag:
 *
 *   <script src="https://example.com/design-system/v1.0.0/app.bundle.min.js"></script>
 *
 * All Bootstrap components with data-bs-* attributes are automatically
 * initialised when this script loads. Do NOT also include
 * bootstrap.bundle.min.js on the page.
 *
 * After this script loads, Bootstrap's API is available globally:
 *   const modal = new bootstrap.Modal(document.getElementById('myModal'))
 */

// Import SCSS — Vite extracts this to app.min.css at build time
import '../scss/main.scss'

// Bootstrap JS (includes Popper via the bundle entry)
// All interactive components: Modal, Dropdown, Tooltip, Popover,
// Collapse, Offcanvas, Tab, ScrollSpy, Toast, Alert, Carousel.
import * as bootstrap from 'bootstrap'

// Expose on window for non-module consuming apps
window.bootstrap = bootstrap
