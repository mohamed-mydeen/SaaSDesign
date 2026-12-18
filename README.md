# BuffetQR
Use Node 22.12+ and run `npm ci`, then `npm run dev` or `npm run build`. Preview the static build with `npm run preview`.

## Cloudflare Pages
Deploy this project directory with Git integration, build command `npm run build`, output `dist`. Keep functions at the project root. Uploading dist alone omits lead capture.

1. Create a D1 database, run schema.sql in its console and bind it as DB to the Pages project. Use a separate database for preview.
2. Set public build variables VITE_PHONE (international format), VITE_EMAIL and VITE_LOCATION. Missing values are hidden. Redeploy after changes.
3. Check POST /api/demo with a test lead and inspect the demos table. The forms collect callback requests. They do not reserve calendar slots or send notifications. Vite alone does not run the function. For local integration use Wrangler Pages dev with a local D1 binding and initialize the same schema.
4. Configure rate limits for POST /api/demo, restrict database access to sales staff and establish a retention schedule and privacy notice before collecting personal details.
5. Verify the suggested plan feature allocations and copy before launch. Scan the workflow QR from the public domain. The photographed QR is decorative. The tutorial is silent and illustrates the interactive steps. Payments, voice indicators, order states and sample tax calculations illustrate the product only.

The build pre-renders Home, Product, Demo, Pricing, Company, FAQs, Contact and a 404 page. Serve dist at the domain root over HTTP. Opening the HTML directly from disk does not support root-relative links. The kitchen and menu photos are generated illustrations. Dashboard metrics are sample data.
