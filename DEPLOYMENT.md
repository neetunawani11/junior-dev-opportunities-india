# Publish the website with GitHub Pages

The project is a static website and needs no server, database, API key, or paid hosting.

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/ (root)**, then save.
5. Wait for GitHub Pages to publish. The site URL will appear in the Pages section.

The homepage is `index.html`; the site loads `data/opportunities.json` in the browser. Keep the repository public if you want the public website to be accessible.

## Local preview

From the repository folder, run:

```bash
python -m http.server 8000
```

Open http://localhost:8000 in a browser. Fetching the JSON file requires serving the folder over HTTP; opening index.html directly as a file may be blocked by browser security.

## Updating listings

Edit `data/opportunities.json` and update `README.md` in the same pull request. Only update `last_checked` after personally reviewing the official employer page. GitHub Actions runs `python check_data.py` on pushes and pull requests.
