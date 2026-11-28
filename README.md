# Deal Board

A Black Friday and Cyber Monday deal finder. It lists real 2026 deals that were found in web search results and read at the store or in a named deals source on Nov 28, 2026.

Each deal card shows the product, the store, a link to the product at that store, the sale price, the usual price, the discount, how much you save, when the price was checked, where the price was read, and a plain verdict on whether it is really a deal.

## Run it

```
node serve.ts
```

Then open http://localhost:8080. Use `--port` for another port, for example `node serve.ts --port 9000`. Node 22 or later is enough. There is no build step and nothing to install.

## What works

- Search across product names, stores, and categories.
- Filters for category, store, and minimum discount.
- Sort by biggest discount, biggest dollar saving, or price either way.
- The same product appears at more than one store where prices differ, so you can compare before you click.
- A phone layout with the same working controls.
- Filter state can ride in the URL, for example `?category=TVs&discount=40` or `?q=LEGO`.

## Files

- `app/index.html` holds the page structure and the controls.
- `app/deals.js` holds the deal data, with the source and check date for each deal.
- `app/filters.js` holds the filtering and sorting logic.
- `app/render.js` renders the deal cards.
- `app/format.js` holds price, discount, and verdict helpers.
- `app/main.js` wires the controls to the data.
- `app/style.css` holds all styling. System fonts only.
- `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`.
- `serve.ts` is the local static server.
- `screenshots/` holds pictures of the site running in a browser.

Prices move fast during Black Friday weekend. Always confirm the live price at the store before you pay.
