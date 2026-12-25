# Body care store

Static shop design preview. No framework.

- `store.json`: the shop name (a placeholder for now) and the browser storage prefix. Change the name here and build again
- `catalogue.js`: categories and products (read from Orobaa's public shop, check before launch)
- `app.js`, `art.js`, `styles.css`, `index.html`: pages, illustrations, styling
- `fonts/`: Bodoni Moda for headings and prices, Jost for everything else (both free under the Open Font License)
- `img/`: product photos by Orobaa, cut out or cropped. Each has a small `-s` version for phones
- `npm run build`: writes the site to `dist/`
- `_headers`: keeps the site out of search engines until launch

Checkout and sign-in are not connected. Orobaa's permission is needed before its photos and product information are used publicly.

## Hosting

Cloudflare Workers, published by Workers Builds from `main`.

| Setting | Value |
| --- | --- |
| Name | `soft-earth` (must match `cloudflare.config.ts`) |
| Production branch | `main` |
| Build command | `npm run build` |
| Deploy command | `npx cf deploy ./dist` |
