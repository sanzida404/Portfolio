# Sanzida Islam – Portfolio

Static site (HTML/CSS/JS), ready for GitHub Pages.

## Deploy
1. Create a repo (e.g. `sanzida404.github.io` for the root URL, or any name).
2. Upload everything in this folder to the repo root (index.html must be at the root).
3. Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)` → Save.

## Update content
Edit only `js/data.js` (news, projects, experience, research, skills, achievements, contact).
Add a news item at the TOP of the `news` array; the News panel scrolls automatically.

## Photos
- Profile photo: `assets/img/profile.jpg` (used in the navbar and hero; "SI" shows if missing)
- Section images: paths are listed in `js/data.js` (e.g. `assets/img/projects/aipfa-1.jpg`). Missing images show colored placeholders.
- Project Live Demo links currently `#`: replace with real URLs.
- Research item 3 (gallstone) is hidden: set `show:true` to display it.
- Colors: change the variables at the top of `css/style.css`.
