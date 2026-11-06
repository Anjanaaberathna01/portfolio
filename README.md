# Portfolio Website (placeholder version)

Plain HTML + CSS + JS – no build step. Works on Vercel as-is.

## What to edit
| What | Where |
|---|---|
| Name, intro, About, Education, social links, email | `index.html` (search for `Your Name`, `[ ... ]`, `your-username`) |
| Skills and all projects (AI/ML, Software, GitHub) | top of `js/main.js` (`SKILLS`, `PROJECTS`) |
| Profile photo | replace `assets/images/profile-placeholder.svg` (or add `profile.jpg` and update the `<img src>`) |
| CV | replace `assets/cv/Your_Name_CV.pdf` (keep the name, or update both links in `index.html`) |
| Colours | CSS variables at top of `css/style.css` (`--or` is the orange) |
| Page title / SEO | `<head>` in `index.html` |

## Run locally
Open `index.html`, or run `npx serve .`

## Deploy: GitHub + Vercel
1. Create a repo on GitHub, then in this folder:
   `git init && git add . && git commit -m "Initial portfolio" && git branch -M main`
   `git remote add origin https://github.com/<your-username>/<repo>.git && git push -u origin main`
2. Go to vercel.com → Add New → Project → import the repo.
3. Framework Preset: **Other**. Leave Build Command empty, Output Directory empty (root). Click Deploy.
4. Every `git push` to `main` redeploys automatically. Add a custom domain under Project → Settings → Domains.
