# Shubham Bhargava — Salesforce Commerce & OMS Portfolio

A responsive, dark-theme personal portfolio built with plain HTML, CSS and vanilla JavaScript. It has no framework, build step, backend, database, paid API or subscription requirement. It can be hosted for free with GitHub Pages.

## Project structure

```text
shubham-bhargava-portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── resume-placeholder.txt
```

The project visuals are made with HTML and CSS, so there are no external image dependencies or proprietary client assets.

## Run locally

1. Download and unzip the project.
2. Open `index.html` in a browser.

For a local web server (optional), open a terminal in this folder and run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish for free with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `shubham-bhargava-portfolio`.
2. Upload the contents of this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. Wait for GitHub Pages to publish. The site URL will be shown in the Pages settings and will usually look like `https://YOUR-USERNAME.github.io/shubham-bhargava-portfolio/`.

A custom domain is optional and may have separate domain-registration costs; the default GitHub Pages URL is free.

## Add your resume PDF

1. Export your resume as a PDF.
2. Name it `resume.pdf`.
3. Put it in the `assets/` folder.
4. The hero and contact section already link to `assets/resume.pdf`.

Until you add the file, the download link will not have a real resume to download. Do not commit a resume containing private information unless you intend it to be publicly accessible.

## Replace project visual placeholders

The project cards currently use CSS-built abstract visuals. They are deliberately generic and do not use client screenshots or logos.

To use an approved project image:
1. Add the image to `assets/`, for example `assets/komoju-architecture.png`.
2. In `index.html`, locate the relevant `<div class="project-art ...">`.
3. Replace its inner illustrative markup with an image, for example:

```html
<div class="project-art">
  <img src="assets/komoju-architecture.png"
       alt="High-level Komoju payment integration architecture">
</div>
```

4. Add this rule to `styles.css` if needed:

```css
.project-art img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 24px;
}
```

Only publish screenshots, diagrams, logos and other materials you are authorized to share. Prefer sanitized, high-level architecture diagrams over client data or internal UI.

## Update contact links

In `index.html`, find the `CONTACT` section and replace:

- `YOUR_EMAIL@example.com` with your professional email address.
- `YOUR-LINKEDIN` with your LinkedIn profile slug.
- `YOUR-GITHUB` with your GitHub username.

The visible link labels are already in place. Also update any Open Graph metadata if you later add a custom site description or title.

## Add certification verification URLs

In `index.html`, find the `certifications` section. Each certification card currently has `href="#"`. Replace the `#` with the public verification URL for that credential, for example:

```html
<a class="cert-card" href="https://your-verification-url.example">
```

Use the actual public URL from your credential profile. Do not publish guessed or fabricated verification links.

## Personalize before publishing

- Add `assets/resume.pdf`.
- Replace the email, LinkedIn and GitHub placeholders.
- Add credential verification URLs.
- Review every project description for accuracy and client disclosure approval.
- Optionally add a professional headshot or approved project architecture visuals.
- If you use a custom domain, configure it in GitHub Pages settings and add the required DNS records with your domain provider.

## Technology

- HTML5 semantic structure
- CSS3 responsive layout, custom CSS illustrations and reduced-motion support
- Vanilla JavaScript for mobile navigation and small interactions
- Google Fonts (Manrope and DM Mono); system fallback fonts remain available if Google Fonts cannot load
