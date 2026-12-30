# Brickville Group Website

Responsive multi-page corporate website for Brickville Group, Embakasi Fedha, Nairobi.

## Pages
- Home
- About
- Services (request-a-quote model; no public prices)
- Our Approach
- Insights
- Contact (quote form by email, or WhatsApp)

## Brand and contact
- Palette: dark chocolate brown, gold and white
- WhatsApp: +254 714 858943
- Email: info@brickvillegroup.co.ke
- Location: Embakasi Fedha, Nairobi, Kenya
- Founder: Francis Mutinda Mulinga

## Run locally
Open `index.html` in a browser. No build step or package manager is required.

The quote form needs PHP, so to test it run `php -S localhost:8000` and open http://localhost:8000/contact.html.

## Deployment
Every push to `main` runs `.github/workflows/deploy.yml`, which uploads the site to cPanel over FTPS. It can also be run by hand from the Actions tab. It needs these repository secrets (Settings > Secrets and variables > Actions):

| Secret | Value |
|---|---|
| `FTP_SERVER` | The cPanel server hostname |
| `FTP_USERNAME` | The full FTP username, e.g. `deploy@brickvillegroup.co.ke` |
| `FTP_PASSWORD` | The FTP account password |
| `FTP_SERVER_DIR` | `./` when the FTP account opens directly in the site folder |

## Quote form
Visitors choose one or more services and get tailored questions for each. The questions live in the `SERVICES` list in `assets/quote-form.js`.

`send-quote.php` emails each request to `info@brickvillegroup.co.ke` and sends the visitor a confirmation from `no-reply@brickvillegroup.co.ke`. Both mailboxes must exist in cPanel. The visitor can send the same details by WhatsApp instead.
