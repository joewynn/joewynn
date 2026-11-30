# joewynn.github.io

Portfolio site for **Joseph Wynn**: detection engineering, network forensics and cyber risk.

**Live site:** https://joewynn.github.io
**Evidence repo:** [cyber-defense](https://github.com/joewynn/cyber-defense) (write-ups, detections, tests, risk models)

---

## What this is

A single-page static site. The page shows a case board of every project by category and status, the featured work, a filterable project list, a "Now building" roadmap, and a toolkit counted from the projects.

The site summarises each project. The full work lives in `cyber-defense` or in each project's own repository.

## Structure

```
.
├── index.html     layout, styling and rendering (rarely edited)
├── projects.js    all content: site details and the project list
├── .nojekyll      serve files as-is, without a Jekyll build
└── README.md
```

No framework, no build step and no dependencies.

## Adding or updating a project

1. Open `projects.js`.
2. Copy an existing entry in `PROJECTS`, paste it at the top, and fill in the fields.
3. Commit and push. GitHub Pages republishes within a few minutes.

```js
{
  id: "botsv1-defacement",              // unique slug, used for #links
  title: "BOTSv1 web defacement investigation",
  short: "BOTSv1 investigation",        // label on the case board
  category: "Write-ups",                // new categories become new filters
  status: "complete",                   // complete | in-progress | planned
  featured: false,                      // true = top section (max 3)
  summary: "One or two sentences: what it is and what it proves.",
  highlights: ["Up to three", "short points"],
  tools: ["Splunk", "SPL", "Sysmon"],
  evidence: "writeups/botsv1-web-defacement",   // path in cyber-defense
  links: { repo: "", demo: "", docs: "" }       // empty = button hidden
}
```

Site details (name, headline, contact links, last-updated date) are in `SITE` at the top of the same file. Evidence links stay hidden until `evidenceLive` is set to `true`.

## Running locally

Open `index.html` in a browser. No server is needed.

## Deployment

GitHub Pages: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.

## License

Code: MIT. Project descriptions and write-ups © Joseph Wynn.
