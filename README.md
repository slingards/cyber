# Shadows Cyber — Rebuilt Static Website

## Important

All HTML pages are intentionally formatted across multiple lines so they are
easy to edit.

The main stylesheet is:

    styles.css

The JavaScript is:

    script.js

Do not delete `styles.css` or move it into another folder unless you also
update the `<link rel="stylesheet">` path in the HTML files.

## Files

- index.html
- services.html
- crypto-recovery.html
- relationship-investigation.html
- about.html
- faq.html
- contact.html
- thank-you.html
- privacy.html
- terms.html
- styles.css
- script.js
- favicon.svg
- apple-touch-icon.svg
- robots.txt
- sitemap.xml
- netlify.toml
- _headers

## Netlify Forms

The contact form uses:

    data-netlify="true"

and:

    name="shadows-cyber-contact"

After deployment to Netlify:

1. Open the Netlify site dashboard.
2. Open Forms.
3. Confirm `shadows-cyber-contact` appears.
4. Submit a test form.
5. Configure email notifications in Netlify if required.

## Custom domain

Connect:

    shadowscyber.com

and make sure the HTTPS certificate is enabled.

## SEO

The website includes:
- unique page titles
- meta descriptions
- canonical URLs
- robots directives
- Open Graph metadata on the homepage
- JSON-LD structured data on the homepage
- robots.txt
- sitemap.xml
- semantic headings
- internal links
- mobile responsive markup

SEO is not guaranteed by metadata alone. For a real business, use truthful
credentials, locations, licenses, staff information, service descriptions,
reviews and other verifiable information.

## Business/legal accuracy

Before giving this website to a legal or private-investigation business,
replace generic wording with the real company's:
- legal business name
- physical location
- jurisdictions served
- licenses/credentials where applicable
- actual services
- actual privacy policy
- actual terms
- real social profiles

Do not claim legal, investigative or recovery credentials that the business
does not actually possess.


## WhatsApp Contact

The primary customer-care contact is WhatsApp:

    +1 (310) 625-8278

The site includes a fixed floating WhatsApp button on the main pages so
visitors can start a conversation without searching for the contact details.

## V4 additions

The homepage now includes a layered command-center hero, animated status,
investigation matrix, case evidence showcase, replaceable local image and
professional testimonial layout. The testimonials are placeholders and must
be replaced with genuine, permission-based testimonials before publishing.

### Netlify Forms

The contact form now explicitly uses `data-netlify="true"`, `netlify`, a
form-name field, honeypot, subject field and a static detection form.
After deployment, verify `shadows-cyber-contact` under Netlify Dashboard -> Forms.
Test the form on the live HTTPS domain rather than by opening the HTML file
locally.


## V5 futuristic hero layer

The hero's right side is now a fully coded interface rather than a blank area:
radar rings, scanning beam, live nodes, target map, investigation matrix,
evidence counters, diagnostics, floating data particles, terminal typing,
mouse parallax, scanline and a system rail.

The extra styling is isolated in `hero-v5.css` so it is easy to edit.


## V6 hero refinements

The hero copy has been shifted slightly right and widened so the status line,
investigation label and main headline have cleaner wrapping on desktop.

A new right-side `Case Intelligence` panel fills the previously empty hero
space with concise TRACE / CONNECT / DOCUMENT workflow information.


## V7 desktop layout fix

The intelligence side panel is now anchored to the hero itself at desktop
widths instead of being positioned inside the command-center grid. This keeps
the hero copy, command HUD, and intelligence panel as separate visual layers.
Laptop breakpoints narrow the side panel while phone/tablet layouts continue
to stack it normally.


## V8 laptop command-center adjustment

The center command display has been given a dedicated minimum width on desktop
and laptop screens so its HUD contents have room to render. The side intelligence
panel and left hero copy are not moved or restyled, and the existing responsive
stacking remains unchanged below 1100px.
