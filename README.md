# Philip Edward: Portfolio

Live site: https://phil230.github.io/portfolio/

Portfolio of Philip Edward, a product designer and AI-native developer. It shows UI/UX projects (mobile apps, web platforms, a game interface), a live English to Idoma translator, a résumé and a training certificate.

## How it was made
- Designed and directed by me; code written with AI assistance (Claude).
- Plain HTML, CSS and JavaScript, no framework and no build step.
- All content lives in `data.js`; `app.js` builds the page from it.
- Versioned with Git and published with GitHub Pages.

## Run it locally
```bash
git clone https://github.com/Phil230/portfolio.git
cd portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```
Then open http://localhost:8000

## Add or remove a project
Each project is one block in `data.js`. Copy a block, change the text and image paths, and save.

## Credits and rights
Designs, images and the résumé are © Philip Edward. Please ask before reusing them.
