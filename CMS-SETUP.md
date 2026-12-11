# Editing the website with Decap CMS

The website content is stored in `content.json`. The editor is available at
`https://sagiveaton.github.io/welcome/admin/`.

## One-time production login setup

GitHub Pages is static and cannot complete GitHub's OAuth sign-in process by
itself. Decap CMS therefore needs a small external OAuth provider. The CMS is
already configured to use Decap's standard GitHub backend; complete one of these
options:

1. Connect `sagiveaton.github.io/welcome` to a Netlify site and enable the GitHub
   authentication provider in that site's Netlify dashboard, following Decap's
   GitHub backend documentation. Netlify is used only for authentication; the
   public website can remain on GitHub Pages.
2. Configure a self-hosted OAuth proxy and add its URL as `backend.base_url` in
   `admin/config.yml`.
3. Subscribe to Decap Turbo and change the backend to its `turbo-github`
   backend.

The GitHub account used to edit must have push access to `sagiveaton/welcome`.

## Publishing

The CMS uses editorial workflow. Saving work creates a draft pull request;
publishing the entry merges that pull request into `main`. The existing GitHub
Pages workflow then deploys the updated site.

## Local editor

Run the Decap proxy in one terminal:

```powershell
npx decap-server
```

Run the website in another terminal:

```powershell
npx serve .
```

Open the local `/admin/` address. The `local_backend: true` setting lets the
local editor read and write repository files without a production OAuth login.
