# United Phone Lab

Production website for United Phone Lab, a phone and device repair shop at 12250 NW 7th Ave, Miami, FL 33168.

Public site: [https://repair.unitedphonelab.com](https://repair.unitedphonelab.com)

## Hosting

This is a static site for GitHub Pages, served from the repository root.

1. In the GitHub repo, open **Settings → Pages**.
2. Set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
3. Set the custom domain to `repair.unitedphonelab.com`.
4. At the DNS host, create a `CNAME` record for `repair` pointing to the GitHub Pages hostname for this repository.
5. Keep the root `CNAME` file and `.nojekyll` file in place.

Internal links and assets are relative, so the same files also work when previewed under a subpath.

## Google Ads landing pages

These pages are `noindex` and are omitted from the sitemap:

- https://repair.unitedphonelab.com/phone/
- https://repair.unitedphonelab.com/laptop/
- https://repair.unitedphonelab.com/tablet/
- https://repair.unitedphonelab.com/gaming-console/

Point each Google Ads campaign at the matching URL after the custom domain is live.

## Tracking and lead delivery

Edit [`assets/config.js`](assets/config.js). That is the only config file.

```js
ga4MeasurementId: "",  // paste a G- ID when Analytics is ready
leadEndpoint: "",      // paste the JSON POST URL when the lead destination is ready
```

Leave a slot empty until it is ready.

- Google Ads tag `AW-18084423908` is installed on every page with gtag.js.
- Website call conversion: `AW-18084423908/vwHYCLu7vuccEOTRqa9D`
- Form conversion: `AW-18084423908/ByqUCKX3yuccEOTRqa9D` fires only after a lead is successfully delivered.
- The quote form POSTs JSON to `leadEndpoint`. If the endpoint is empty or delivery fails, the visitor is asked to call or text. The site does not show a false success.

### Google Apps Script option

A ready-to-paste script is in [`docs/google-apps-script.js`](docs/google-apps-script.js). It appends each lead to a Google Sheet and emails the owner.

1. Create a Google Sheet.
2. Open **Extensions → Apps Script** and paste the script.
3. Set `SHEET_ID` and `OWNER_EMAIL`.
4. Deploy as a web app: execute as yourself, access **Anyone**.
5. Paste the web app URL into `leadEndpoint` in `assets/config.js`.

The form first tries `Content-Type: application/json`, then retries as `text/plain` so Apps Script can accept the same JSON body.

## Hours and pricing

Hours are **24/7 by appointment**. Call ahead. Do not advertise unrestricted walk-in hours.

Pricing varies by device, repair, and part quality. The site does not list dollar prices.
