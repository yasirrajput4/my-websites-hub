# My Websites — Hub Page

A simple hub/index page that links out to 5 of my websites, all in one place.

🔗 **Live:** [my-websites-hub.netlify.app](https://my-websites-hub.netlify.app)

## Folder Structure

```
my-websites-hub/
├── index.html          ← Hub page (links to all 5 websites)
├── style.css            ← Hub page styling
├── website-1/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── website-2/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── website-3/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── website-4/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── website-5/
│   ├── index.html
│   ├── style.css
│   └── app.js
└── README.md
```

## Getting Started

Clone this repository:

```bash
git clone https://github.com/yasirrajput4/my-websites-hub.git
cd my-websites-hub
```

Then open `index.html` in your browser to view the hub page.

## How to Use

1. Each `website-X` folder currently contains a placeholder page.
2. Replace the placeholder files inside each folder with your actual project's
   `index.html`, `style.css`, and `app.js`.
3. Update the card titles in the hub `index.html` if needed.
4. Deploy the whole `my-websites-hub` folder to any static hosting service
   (GitHub Pages, Netlify, Vercel — all free), so you only need to share
   one link that leads to all 5 websites.

## Notes

- The hub page is built with plain HTML/CSS — no framework used.
- Each website has its own folder, so they stay fully independent —
  one site's CSS/JS won't affect another.
- Design theme: a dark card grid, each website represented as its own
  numbered card with a unique accent color.

## Deployment

This project is deployed on **Netlify**: [my-websites-hub.netlify.app](https://my-websites-hub.netlify.app)

To deploy your own copy:

1. Push this folder to a GitHub repository.
2. Go to [Netlify](https://app.netlify.com) → **Add new site** → **Import an existing project**.
3. Connect your GitHub repo and leave the build settings empty (this is a static site).
4. Netlify will give you a live link once deployed.
