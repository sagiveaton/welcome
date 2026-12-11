# Welcome

## Testing changes before committing

From the repository root, review the changes first:

```powershell
git diff
git status
```

Validate `content.json`:

```powershell
node -e "JSON.parse(require('fs').readFileSync('content.json','utf8')); console.log('content.json is valid')"
```

Start the Decap CMS proxy in one terminal:

```powershell
npx decap-server
```

Start the local website in another terminal:

```powershell
npx serve .
```

Open the local URL printed by `serve`, usually `http://localhost:3000`, and:

- Verify the public website and any changed content or images.
- Open `/admin/` and confirm that the CMS configuration loads without errors.
- Check the browser console for errors.
- Verify the layout at desktop and mobile widths.

This repository does not currently contain an automated test suite. GitHub Pages
deploys the static files from `main` through the workflow in
`.github/workflows/deploy.yml`.
