# Buvuma Palm Oil Sales Management System

A premium, mobile-first, frontend-only sales management platform for a palm oil business in Buvuma, Uganda. Built with HTML5, CSS3, Bootstrap 5, vanilla JavaScript (ES6+), Chart.js, DataTables, SweetAlert2, Font Awesome, and Google Fonts. Data persists entirely in `localStorage`, while the codebase is architected (repositories + services) so it can be migrated to PHP + MySQL later **without changing the UI**.

## Quick Start

1. Unzip the project.
2. Open `index.html` in any modern browser (Chrome, Edge, Safari, Firefox).
   - No build step, no server, no dependencies to install.
   - For best performance on slow connections, you may also serve via any static server (e.g. `python -m http.server`).
3. The app self-seeds with realistic sample data on first launch.

## Modules

- **Dashboard** — Today/Weekly/Monthly/Total revenue, KG sold, transactions, average sale, active price, payment-method donut, 30-day revenue trend, recent sales.
- **Sales** — Create / edit / delete / search / filter / sort / paginate. Auto-calculation `Amount = KG × Unit Price` updates live.
- **Pricing** — Add, edit, activate, deactivate prices. Active price auto-fills the new-sale form.
- **Customers** — Auto-aggregated from sales: totals spent, KG, last purchase, etc.
- **Reports** — Daily, Weekly, Monthly, Annual, and Custom Range with growth vs previous window.
- **Analytics** — MoM growth, peak day, best month, weekday distribution, top customers.
- **Backup & Recovery** — Full JSON export, sales/customers CSV export, JSON import, wipe.
- **Settings** — Business profile, theme (light/dark).

## Architecture

```
/assets
  /css           styles.css   (design system, tokens, glassmorphism)
  /js
    /utils       format, dom, validate, toast
    /storage     localStorageAdapter.js  (single I/O point — swap for HTTP later)
    /repositories  BaseRepository + sales/prices/customers/settings
    /services    salesService, pricingService, customersService,
                 reportsService, analyticsService, backupService
    /charts      chartFactory (Chart.js wrapper, theme-aware)
    /components  modal
    /pages       dashboard, sales, pricing, customers, reports, analytics, backup, settings
    /data        seed.js
    app.js       router / theme / sidebar / FAB
index.html
```

### Migrating to PHP + MySQL later

Because all read/write goes through `LocalStorageAdapter` and the repositories, you can:

1. Replace `localStorageAdapter.js` with an HTTP adapter that calls PHP endpoints returning JSON.
2. Keep every service, page, and component exactly the same.
3. Mirror collections (`sales`, `customers`, `prices`, `settings`) as MySQL tables 1:1.

The UI/UX, validation, calculations, formatting, and workflows remain unchanged.

## Notifications

Toast notifications fire for: sale saved/updated/deleted, price changes, backup completed, restore completed, errors.

## Accessibility & Performance

- Mobile-first responsive layout (works smoothly down to 320px width).
- Touch-friendly tap targets (≥40px).
- Keyboard accessible modals and forms.
- Glassmorphism + soft shadows + smooth transitions, optimized for low-end devices.
- Print stylesheet for reports.

## License

Proprietary — Buvuma Palm Oil Co. (sample project).
