# Working on this portfolio

This repo is Dimuth Panditharatne's personal portfolio, published with GitHub Pages at
https://cfxgreen.github.io/dimuth-portfolio/

## Rules from the owner

- **Ask before any big workaround.** If something blocks the work (access, accounts,
  tools, network, permissions), stop, explain the problem in plain language, and get
  the owner's OK before trying a different route.
- Explain changes in plain, non-technical language.
- Don't publish to the live site (push to `main`) without the owner's go-ahead.

## How the site is built

- Plain hand-written HTML/CSS/JS, no build step:
  - `index.html`: all page content (About, Experience, Publications, Projects, Skills)
    plus a hidden printable résumé (`.resume-content`) used by the "Download Resume" button.
  - `style.css`: styles, including `@media print` rules for the résumé.
  - `script.js`: tab switching, smooth scrolling, résumé printing.
- Pushing to `main` updates the live site within a minute or two.
- Files in this repo are publicly visible, so never commit private info
  (phone numbers, home address) unless the owner explicitly wants it on the site.
