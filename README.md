# Elliott Rutherford — Portfolio

Personal portfolio site for Elliott Rutherford, Computer Science student at Marshall University.

**Live site:** https://elliottrutherford.github.io

## What's here

A static site with no build step: plain HTML, CSS and a little JavaScript, hosted on GitHub Pages.

```
index.html          Home page
pages/              About (with education), Projects, Repo Health Monitor case study,
                    Experience, Contact
css/styles.css      All styles (colors and fonts are set as variables at the top)
js/script.js        Scroll reveals, mobile menu, active nav link, latest-release badge
assets/             Résumé PDF, project screenshots, link-preview image
```

## Run it locally

Any static file server works. From the project folder:

```
python -m http.server 5173
```

Then open http://localhost:5173. Opening `index.html` directly also works, but some browsers block the stylesheet or scripts on `file://` pages.

## Updating

- **Projects:** add a `.project-card` block to `pages/projects.html`. Copy an existing card as a starting point.
- **Résumé:** export the updated résumé to PDF and replace `assets/Elliott_Rutherford_Resume.pdf`, keeping the same file name so the links keep working.
- **Publishing:** push to `main`. GitHub Pages redeploys automatically, usually within a minute.

## Contact

See the [contact page](https://elliottrutherford.github.io/pages/contact.html), or find me on [LinkedIn](https://www.linkedin.com/in/elliott-rutherford/) and [GitHub](https://github.com/ElliottRutherford).
