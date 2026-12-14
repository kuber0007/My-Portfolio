# Kuber Sondhi — Software Developer Portfolio

A clean, responsive portfolio built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**, faithfully implementing the Google Stitch desktop and mobile designs.

## 1. How to Run Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## 2. How to Edit Content (`src/data.js`)

All portfolio text, links, project entries, skills, achievement details, and contact information live in a single file: **`src/data.js`**.

Open `src/data.js` and edit `portfolioData`:

- `site`: Brand name, logo path, and resume PDF link (`/assets/resume.pdf`).
- `navLinks`: Section IDs and labels shown in the navbar and mobile drawer.
- `hero`: Status badge, headline, subtitle, CTA buttons, social URLs, and portrait image.
- `about`: Bio paragraph and the 3 highlight cards.
- `projects`: `items` array (`ProjectFlow`, `Victory Zone`) and the `moreBanner` GitHub card.
- `skills`: Four skill categories (`Languages`, `Frameworks & Libraries`, `Databases & Cloud`, `Concepts & Tools`).
- `achievement`: Hackathon badge, title, stage photo, and summary paragraphs.
- `contact` & `footer`: Email address, social cards, location, and footer text.

## 3. Assets & Placeholders (`public/assets/`)

Images are served from `public/assets/` (referenced in `src/data.js` as `/assets/...`):

- **Project & portfolio assets:** `ks-logo.png`, `favicon.png`, `portrait.jpg`, `projectflow.png`, `victory-zone.jpg`, `about-bg.jpg`, `hackathon.jpg`
- **Add / replace these placeholders:**
  - `public/assets/resume.pdf` — Add your actual resume PDF so the **Resume** and **Download Resume** buttons work.
  - `public/assets/og-image.png` *(optional)* — Replace with a custom 1200×630 Open Graph preview image for social link sharing.

## 4. How to Deploy on Vercel

### Option A: Via Vercel Dashboard (Recommended)
1. Push this repository to GitHub (`github.com/kuber0007/kuber-portfolio`).
2. Log in to [vercel.com](https://vercel.com) and click **Add New… → Project**.
3. Import your GitHub repository.
4. Confirm the build settings (Vercel auto-detects Vite):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. Every future push to `main` will automatically redeploy.

### Option B: Via Vercel CLI
```bash
npm install -g vercel
vercel login
vercel --prod
```
