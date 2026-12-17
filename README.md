# Darwin Technologies & Exports — Company Website

**Live site:** https://navaneeth1324.github.io/darwin-website/

This is the official website of **Darwin Technologies & Exports Pvt. Ltd.**, an engineering and fabrication company based in Hyderabad, Telangana. Darwin builds machinery for oil extraction, edible oil refineries, allied projects and the chemical industry, with fabrication done in-house at its own manufacturing site.

Its main product is the **Palm Fibre Oil Extraction (PFOE) plant**. A PFOE plant recovers the 4–6% oil left in palm-pressed fibre before that fibre is burned as boiler fuel, bringing it down to about 0.9–1.2%. The team has delivered fibre oil, kernel and palm kernel cake extraction projects for leading palm oil groups in Malaysia and Indonesia since 2007.

## What the website does

The site introduces the company to palm oil mills and process industry clients, and turns visitors into enquiries.

| Page | What it covers |
|---|---|
| **Home** | What Darwin builds, key figures, and a short overview of past projects |
| **About** | The company, its Hyderabad manufacturing site, and photos from a PFOE installation |
| **Experience** | 22 delivered and ongoing projects, a projects-by-year chart, and a project list you can filter by type |
| **PFOE Plant** | How the plant works step by step, before and after oil content, a reference case (500,000 t FFB to 2,800 t recovered oil a year), the red palm fibre oil product and its use in poultry feed, and solvent safety design |
| **Contact** | A site assessment enquiry form for mills interested in a plant, consultation or solvent plant parts |

## How it's built

- **Plain HTML, CSS and JavaScript.** No framework and no build step, so it loads fast and is simple to edit.
- **Hosted free on GitHub Pages.** Every change pushed to the `main` branch goes live in about a minute.
- **Responsive design.** It works on phones, tablets and desktops, with a collapsible menu on small screens.
- **Small touches.** Numbers count up as they scroll into view, the projects chart animates, and the project list can be filtered. All motion turns off for visitors who prefer reduced motion.

## Enquiry form integration

The Contact page form is connected to **Google Forms**, so no server or paid form service is needed:

1. A visitor fills in the form on the website, which keeps the site's own design.
2. When they submit it, the site sends the answers straight to a linked Google Form and shows a thank-you message.
3. Each enquiry lands in Google Forms (and can be linked to Google Sheets), and an email alert is sent for every new response.

The form asks for name, company, phone number, project region (in or out of India, plus country), the type of service needed, and a message.

## Project structure

```
index.html         Home
about.html         About
experience.html    Projects and experience
pfoe-plant.html    PFOE plant technology
contact.html       Site assessment / enquiry form
styles.css         All styling
script.js          Project data, animations and the form integration
images/            Photos
```

## Contact

**Darwin Technologies & Exports Pvt. Ltd.**
Registered office: 16-11-511/D/414/2 Shalivahana Nagar, Moosarambagh, Hyderabad, Telangana 500036
Manufacturing site: TSIIC Park, Dandu Malakapur, Telangana
Email: darwintechexports@gmail.com

© 2026 Darwin Technologies & Exports Private Limited · CIN U29304TG2022PTC161730
