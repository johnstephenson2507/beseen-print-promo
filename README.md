# BE SEEN Print & Promo website

Source for https://www.beseenprintandpromo.co.uk/.

- The website files are the HTML, CSS, JS and images in this folder.
- Cloudflare Worker `beseen-print-promo` serves the site (see `wrangler.jsonc` and `src/worker.js`).
- The quote form is sent by formsubmit.co to the main Gmail, then shows `/thanks`.
- Undo any update from Cloudflare > beseen-print-promo > Deployments.
