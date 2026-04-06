# Muhammad Aziz Muslim - GitHub Pages Website

This is a static website designed for **GitHub Pages + GitHub Actions**.

## Key Point
You can edit content directly on GitHub (no framework build step required):
- Update text in `data/site-content.json`
- Upload new images/documents into `assets/`
- Change profile/background image paths in `data/site-content.json`
- Add YouTube embeds and links in `data/site-content.json`

Every change pushed to `main` auto-deploys via GitHub Actions.

## Project Structure
```
.
├── .github/workflows/deploy.yml
├── assets
│   ├── css/styles.css
│   ├── docs/
│   ├── img/
│   └── js/main.js
├── data/site-content.json
├── index.html
└── README.md
```

## Which files to upload to GitHub
Upload **all files and folders in this project**, including:
- `.github/workflows/deploy.yml`
- `index.html`
- `assets/`
- `data/`
- `.gitignore`
- `README.md`

Do **not** upload:
- Local system files like `.DS_Store`
- Any private notes or secrets (none are needed for this website)

## Deploy Steps on GitHub (Detailed)
1. Create a new repository on GitHub (public or private).
2. Upload all project files from this folder to the repository root.
3. Ensure default branch is `main`.
4. Go to `Settings` -> `Pages`.
5. Under **Build and deployment**, set **Source** to `GitHub Actions`.
6. Go to the `Actions` tab and confirm workflow `Deploy static site to GitHub Pages` runs successfully.
7. After success, open the URL shown in the workflow output (or in Pages settings).

## How to edit content directly in GitHub
1. Open `data/site-content.json`.
2. Click edit (pencil icon), change text or links, then commit.
3. For image/document changes:
   - Upload file to `assets/img/` or `assets/docs/`
   - Update path in `data/site-content.json`
4. For YouTube video:
   - Add embed URL to `media.youtubeEmbeds`, format:
     `https://www.youtube.com/embed/VIDEO_ID`
5. Commit changes to `main`. Deployment runs automatically.

## Common edits
- Name/title/tagline: `profile`
- Education: `education`
- Research interests: `researchInterests`
- Projects: `researchProjects`
- Publications: `publications`
- Skills: `skills`
- Contact/socials: `contact`
- Footer text and tags: `footer`

## Notes
- The site is responsive and modern academic style.
- No rebuild tool is required, only static file updates.
