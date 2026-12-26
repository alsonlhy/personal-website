# Alson Lam's portfolio

https://alsonlhy.github.io/personal-website/

A single-page portfolio in plain HTML, CSS and JavaScript. There is no build step and no third-party script, font or icon service. The only outside request is the contact form, which posts to [Web3Forms](https://web3forms.com/).

## What's on the site

- `index.html` is the portfolio: skills, experience, education, projects, leadership, certificates and contact.
- `projects/` has one page per project, linked from the project cards:
  - **HDB resale price predictor**: my [HDB regression model](https://github.com/alsonlhy/HDB-Resale-Analysis) running in the browser.
  - **Singapore CPI analysis**: hawker prices from 2014 to 2024, from my [CPI project](https://github.com/alsonlhy/singapore-cpi-dashboard).

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The main page and its text |
| `projects/` | The project pages |
| `styles.css` | Colours (at the top, in `:root`), type and layout |
| `js/site.js` | Skyline drawing, menu and contact form |
| `js/projects.js` | The demos on the project pages |
| `js/data.js` | Model coefficients and hawker prices |
| `fonts/` | Anybody and Hanken Grotesk, with their licences |
| `cv/cv.html` | CV page, and the source for `cv/Alson_Lam_CV.pdf` |

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Update it

- **Text**: edit `index.html`.
- **Colours**: change the variables at the top of `styles.css`.
- **HDB model**: after retraining, copy the new intercept and coefficients into `js/data.js`.
- **New project**: copy an `<li>` in the Projects section of `index.html`, then change the image, text and links.
- **Contact form**: replace the Web3Forms `access_key` in `index.html`.
