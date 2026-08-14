# Deploy to Vercel

1. Fork or clone the repository and push it to a GitHub repo.
2. In Vercel, click **New Project** → **Import Git Repository** and select the repo.
3. Vercel will auto‑detect the static‑HTML framework; no custom build command is required.
4. Click **Deploy**. Vercel will serve the HTML files and apply the rewrites defined in `vercel.json`.

# Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| *(none)* | No environment variables are needed for this static site. | No |

# First‑time Setup

- No database or backend services are required.
- Ensure the `public/robots.txt` and `public/sitemap.xml` are present for SEO.
- After deployment, verify that the URLs (e.g., `/menu`, `/reservation`) correctly resolve to their respective `.html` pages.