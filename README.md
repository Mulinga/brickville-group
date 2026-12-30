# Brickville Group Website

Responsive multi-page corporate website for Brickville Group, Embakasi Fedha, Nairobi.

## Pages
- Home
- About
- Services (request-a-quote model; no public prices)
- Our Approach
- Insights
- Contact (WhatsApp enquiry handoff)

## Brand and contact
- Palette: dark chocolate brown, gold and white
- WhatsApp: +254 714 858943
- Email: mulingafrancis@gmail.com
- Location: Embakasi Fedha, Nairobi, Kenya
- Founder: Francis Mutinda Mulinga

## Run locally
Open `index.html` in a browser. No build step or package manager is required.

## GitHub Pages
The site is plain static HTML/CSS/JS and is suitable for GitHub Pages. In repository Settings → Pages, select **Deploy from a branch** and choose `main` / `/(root)`, or use a Pages Actions workflow. When the custom domain is registered, add it in Pages settings and configure the DNS records GitHub provides. HTTPS can then be enabled after DNS validation.

## Enquiry form
Visitors choose one or more services and get tailored questions for each. The questions live in the `SERVICES` list in `assets/quote-form.js`. The contact form opens WhatsApp with a prefilled message. It does not submit data to a server or store visitor information.
