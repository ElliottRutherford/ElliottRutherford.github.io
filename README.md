# Elliott Rutherford — Portfolio

Personal portfolio site for Elliott Rutherford, Computer Science student at Marshall University.

**Live site:** https://elliottrutherford.github.io

## What's here

A static site with no build step: plain HTML, CSS and a little JavaScript, hosted on GitHub Pages.

```
index.html          Home page
about/              About (with education)
projects/           Projects, plus the Repo Health Monitor case study in repo-health-monitor/
experience/         Experience
contact/            Contact
404.html            Shown for any address that doesn't exist
sitemap.xml         Page list for search engines (update lastmod when a page changes)
robots.txt          Lets crawlers in and points them to the sitemap
pages/              Redirects from the old /pages/*.html addresses, so shared links keep working
css/styles.css      All styles (colors and fonts are set as variables at the top)
js/script.js        Scroll reveals, mobile menu, active nav link, latest-release badge
assets/             Résumé PDF, project screenshots, link-preview image
```

## Run it locally

Any static file server works. From the project folder:

```
python -m http.server 5173
```

Then open http://localhost:5173. Use a server rather than opening `index.html` directly: each page lives in its own folder (`/about/`, `/projects/`), and links to folders only work when a server is serving them.

## Updating

- **Projects:** add a `.project-card` block to `projects/index.html`. Copy an existing card as a starting point.
- **Résumé:** export the updated résumé to PDF and replace `assets/Elliott_Rutherford_Resume.pdf`, keeping the same file name so the links keep working.
- **Publishing:** push to `main`. GitHub Pages redeploys automatically, usually within a minute.

## Contact

See the [contact page](https://elliottrutherford.github.io/contact/), or find me on [LinkedIn](https://www.linkedin.com/in/elliott-rutherford/) and [GitHub](https://github.com/ElliottRutherford).
