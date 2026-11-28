# VESPER Official Store — Starter Website

Static responsive HTML/CSS/JavaScript starter.

## Files
- `index.html` — page structure and copy
- `styles.css` — responsive styling
- `script.js` — product inquiry behavior
- `assets/` — add approved VESPER logo and product photos here

## Preview
Open `index.html` in a browser.

## Before launch
1. Replace the CSS product illustrations with your actual approved product photos.
2. Preserve your existing T-shirt and off-white crewneck artwork exactly.
3. Update the Instagram URL in `script.js` when your official account is ready.
4. Add prices, sizing, material, pre-order dates, shipping, and cancellation/refund terms.
5. Add WhatsApp ordering only after you have a dedicated business number.

## Deploy with GitHub + Cloudflare Pages
1. Create a GitHub repository named `vesper-store`.
2. Upload the contents of this folder to the repository root (not the ZIP itself).
3. In Cloudflare Dashboard, open Workers & Pages → Create application → Pages → Connect to Git.
4. Select your `vesper-store` repository.
5. For plain HTML, set build command to `exit 0`; set the output directory to the repository root (`/` or `.` as accepted by the dashboard).
6. Deploy. Cloudflare provides a `*.pages.dev` URL.

No payment gateway is connected yet. Initially, use Instagram/WhatsApp to confirm orders and payment details manually.
