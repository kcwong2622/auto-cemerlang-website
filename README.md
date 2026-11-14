# AUTO CEMERLANG website — first local version

This is a dependency-free static homepage built from the visual reference in the project request. It uses `assets/AUTO_CEMERLANG_Logo_Transparent.png`, a transparent-background copy of the official local AUTO CEMERLANG logo, and a generated, unbranded showroom hero. The Lexus RX image is marked as a model reference, not a stock listing.

## Preview locally

From the project root, run:

```sh
python3 -m http.server 8000 --directory website
```

Then open `http://localhost:8000` in a browser.

## Current scope

- Responsive home page, navigation, brand-reference links, new/pre-owned toggle, and brand search.
- Standalone vehicle-brochure catalogue with brand filters and local PDF links.
- Enquiry builder prepares a message locally and lets the visitor copy it. It does not send or store visitor details.
- No live inventory, CRM, contact destination, WhatsApp number, price feed, or financing integration is connected.
- Brochure PDFs remain in the project reference folders and are not duplicated into the website. For production hosting, select and obtain permission for the brochures to publish, copy those approved PDFs into website-hosted assets, and update the local links. The site does not claim authorized-dealer status.

Before launch, confirm the business contact route, approved vehicle content and imagery, hosting/domain setup, privacy notice and consent requirements, and any dealer-brand permissions. Then connect the enquiry flow and live inventory to approved systems.
