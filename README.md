# Alson Lam's portfolio

https://alsonlhy.github.io/personal-website/

A single-page portfolio in plain HTML, CSS and JavaScript. There is no build step and no third-party script, font or icon service. The only outside request is the contact form, which posts to [Web3Forms](https://web3forms.com/).

## What's on the site

`index.html` is the whole portfolio: skills, experience, education, projects, leadership, certificates and contact. Projects are cards that link out to the live app, the dashboard and the code.

## Files

| File | What it holds |
| --- | --- |
| `index.html` | The page and its text |
| `styles.css` | Colours (in `:root`), type and layout |
| `js/site.js` | Phone menu, active menu link and contact form |
| `images/`, `icons/` | Photos, logos and skill icons ([Devicon](https://devicon.dev/), MIT; [Lucide](https://lucide.dev/), ISC; [Simple Icons](https://simpleicons.org/), CC0) |
| `fonts/` | Poppins, with its licence |
| `cv/Alson_Lam_CV.pdf` | CV download, exported from "Alson Lam – Resume (Website)" in Google Docs |
| `cv/cv.html` | The same CV as a web page. Update both together |
| `CLAUDE.md` | Rules for content, design, the CV and Git when changing the site |

## Run it locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Update it

- **Text**: edit `index.html`.
- **Colours**: change the variables in `:root` near the top of `styles.css`.
- **New project**: copy an `<article>` in the Projects section of `index.html`, then change the image, text and links.
- **New certificate**: copy an `<li>` in the Certificates section.
- **Contact form**: replace the Web3Forms `access_key` in `index.html`.
