# United Phone Lab — internal setup

These notes are for the site owner. They are not linked from the public pages.

GitHub Pages is served from the repository root with `.nojekyll`, so any committed file can still be downloaded if someone requests its URL directly. Keep this folder unlinked.

## Hosting

1. GitHub Pages: deploy from `main`, folder `/ (root)`.
2. Custom domain: `repair.unitedphonelab.com`.
3. Keep the root `CNAME` and `.nojekyll` files.

## Config

Edit `assets/config.js`:

- `ga4MeasurementId`: paste a `G-` ID when Analytics is ready.
- `leadEndpoint`: paste the JSON POST URL when the lead destination is chosen.

Until `leadEndpoint` is set, the form asks the visitor to call or text.

## Google Apps Script

Use `internal/google-apps-script.js`. It appends each lead to a Sheet and emails the owner.

The website sends `text/plain` JSON to `script.google.com` endpoints and `application/json` to every other endpoint. The script must return JSON with `"ok": true`.

## Ads landing pages

- https://repair.unitedphonelab.com/phone/
- https://repair.unitedphonelab.com/laptop/
- https://repair.unitedphonelab.com/tablet/
- https://repair.unitedphonelab.com/gaming-console/
