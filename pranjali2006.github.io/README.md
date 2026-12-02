# Pranjali Yewale — AI/ML & Research Portfolio

Static personal portfolio built with **HTML5, CSS3, and Vanilla JavaScript** for GitHub Pages deployment (`https://pranjali2006.github.io/`).

## Project Structure

```text
pranjali2006.github.io/
├── index.html               # Semantic HTML5 layout across all 11 sections
├── css/
│   └── style.css            # Responsive dark navy / charcoal design system
├── js/
│   └── script.js            # PORTFOLIO_DATA configuration, rendering, filtering, modal
├── assets/
│   ├── images/
│   │   └── profile.png      # Profile portrait
│   └── icons/
│       └── favicon.svg      # Custom SVG favicon
├── resume/
│   └── README.md            # Instructions for adding resume.pdf
└── README.md
```

## Key Features

- **Verified Accuracy**: Separates demonstrated skills from frameworks currently being learned (`TensorFlow / Keras`), avoids artificial skill percentages or progress bars, and uses editable placeholders for unverified internships, certifications, datasets, and metrics.
- **Easy Maintenance**: All skills, featured projects, additional projects, internships, training, research tracks, and certifications live in `PORTFOLIO_DATA` inside `js/script.js`.
- **Interactive Project Details**: Accessible modal dialogs display objective, problem statement, dataset info, methodology, implementation notes, results status, and GitHub links.
- **Zero Backend Required**: Works directly on GitHub Pages with static `mailto:` contact integration and automatic detection when `resume/resume.pdf` is added.

## Updating Placeholders & Adding Your Resume

1. **Projects, Internships, Certifications**: Edit `PORTFOLIO_DATA` in `js/script.js` to replace any `[Editable Placeholder: ...]` fields or add verified GitHub repository URLs.
2. **Resume PDF**: Place your finalized PDF at `resume/resume.pdf`. When served over HTTP/HTTPS (including GitHub Pages), the site automatically detects `resume/resume.pdf` and activates the **Download Resume (PDF)** buttons (you can also set `resume.available: true` in `js/script.js`).

## Local Preview

Run a static server inside `pranjali2006.github.io/`:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

## Deploying to GitHub Pages (`pranjali2006.github.io`)

1. Create or open the repository named **`pranjali2006.github.io`** under your GitHub account (`pranjali2006`).
2. Copy the contents of `pranjali2006.github.io/` into the root of that repository.
3. Commit and push to the `main` branch (only when you are ready to publish).
4. In GitHub repository **Settings → Pages**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` / `/ (root)`
5. Your portfolio will be live at `https://pranjali2006.github.io/`.
