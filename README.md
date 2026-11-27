# For Shrishti, with love

A personal, polished, mobile-first apology website from Priyansh to Shrishti.

## 🌟 Live Demo

Once deployed on GitHub Pages, the site is live at:
https://anindyaTHEgrt.github.io/supersorryshrishti/

## 🛠 Local Preview

To view the website locally, open `index.html` directly in your browser or run a lightweight local server:

```bash
# Python 3
python -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## ✍️ Customizing

- **Apology Letter:** Edit the note in `index.html` inside the `<!-- EDITABLE APOLOGY COPY START -->` block.
- **Photos:** Place your personal memories into the `images/` directory:
  - `images/photo-1.jpg`
  - `images/photo-2.jpg`
  - `images/photo-3.jpg`
  - `images/photo-4.jpg`

  Until photos are added, the site displays elegant placeholder cards with no broken-image icons. Once added, clicking any photo opens it in a full-screen lightbox.

## 🚀 GitHub Pages Deployment

The repository includes an automated GitHub Actions deployment workflow (`.github/workflows/deploy.yml`):

1. **Deploy via GitHub Actions (Recommended):**
   - In your GitHub repository, navigate to **Settings** → **Pages**.
   - Under **Build and deployment** → **Source**, select **GitHub Actions**.
   - Every push to the `main` branch will automatically deploy the site.

2. **Deploy from branch (Alternative):**
   - Under **Settings** → **Pages** → **Source**, select **Deploy from a branch**.
   - Choose `main` branch and `/ (root)` folder, then click **Save**.
