# WRG Salary Calculator

A salary break-up and hike calculator that works offline and installs like an app on laptops and phones.

## Put it online with GitHub Pages (no Git needed)

Only the person hosting it needs a GitHub account. Everyone else just opens the link.

1. Sign in at https://github.com (a free account is enough).
2. Click **+** (top right) → **New repository**. Name it `salary-calculator`, choose **Public**, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**.
4. Unzip `salary-calculator.zip`. Select everything *inside* the folder (`index.html`, `sw.js`, `manifest.webmanifest`, `README.md`, and the `fonts`, `icons` and `vendor` folders) and drag it all into the upload area. Click **Commit changes**.
5. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch** and Branch to **main** / **(root)**, then click **Save**.
6. After 1–2 minutes the page shows your link: `https://<your-username>.github.io/salary-calculator/`

Share that link with the team.

## Install it like an app

- **Android (Chrome):** open the link, tap ⋮ → **Add to Home screen** / **Install app**
- **iPhone (Safari):** open the link, tap Share → **Add to Home Screen**
- **Laptop (Chrome / Edge):** click the install icon in the address bar, or the **+ Install app** button in the app's header

After the first visit, it works offline.

## Changing the salary rules

All the rules are in one block near the bottom of `index.html` (search for `RULES`):
Basic 50% of gross, HRA 40% of Basic, Conveyance 2,000, Medical 3,000,
EPF 12% of Basic with Basic capped at 25,000, Profession Tax 2,500/yr, LWF 100/month, Medical Insurance 5,00,000.

To update the app, upload the changed file to the repository again, and in `sw.js` change
`VERSION` (e.g. `wrg-salary-v1.2`) so installed copies pick up the update.

## Privacy

All calculations and the shareable image are made on the device. Nothing is sent or stored.
Free GitHub Pages needs a public repository, so the code is visible, but it contains no salary data.
