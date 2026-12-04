# Sanzida Islam — Portfolio

A responsive personal portfolio built with plain HTML, CSS, and JavaScript. It presents Sanzida's background, projects, experience, research, skills, achievements, and contact links.

## Highlights

- Mobile-friendly layout for Android phones and larger screens
- Light and dark themes
- Project cards with live demos, GitHub repositories, and image/video galleries
- Scrollable news feed, shown newest first
- Experience, research, and achievement sections with event photos and certificates
- No build step or package installation required

## Run locally

Open `index.html` in a browser, or serve this folder with any static web server.

## Update portfolio content

- Edit `js/data.js` to update the profile summary, news, projects, experience, research, skills, achievements, and contact details.
- Keep news entries in chronological order and append new updates to the end; the page displays the newest entry first.
- Put images and videos under `assets/img/`, then add their relative paths to the matching item in `js/data.js`.
- Set `animate:false` on a single-image experience or achievement item to keep its card static.
- Edit `css/style.css` to adjust colors, layout, and responsive styling.

## Deploy on GitHub Pages

This is a static site and does not need a build command. Upload the contents of this folder to the root of the `main` branch. In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.

For the `sanzida404/Portfolio` repository, the expected Pages URL is:

`https://sanzida404.github.io/Portfolio/`
