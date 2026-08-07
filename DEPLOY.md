# Putting the site online

Free hosting on GitHub Pages, pointed at the domain.com domain. Free HTTPS too.
Once this is set up, every `git push` republishes the site in about two minutes.

You need to do steps 1, 2 and 4 yourself (they need your GitHub password and
your domain.com login). Step 3 is one command.

---

## 1. Create the repository

On GitHub, signed in as your new account:

1. Go to **[github.com/new](https://github.com/new)**.
2. **Repository name:** `rameen-portfolio`
3. Leave it **Public**. Pages is free on public repos; private repos need a paid plan.
4. Do **not** tick "Add a README", "Add .gitignore", or "Choose a license". The
   repo here already has files, and those options would collide with them.
5. **Create repository.**

## 2. Push this folder to it

Replace `YOUR-USERNAME` with your GitHub username:

```bash
cd /Users/main/rameen-portfolio && git remote add origin https://github.com/YOUR-USERNAME/rameen-portfolio.git && git branch -M main && git push -u origin main
```

GitHub will ask you to sign in. If it asks for a password, it wants a
**personal access token**, not your account password: create one at
**Settings → Developer settings → Personal access tokens → Tokens (classic)**,
tick the `repo` and `workflow` scopes, and paste the token as the password.

## 3. Turn Pages on

In the repo: **Settings → Pages → Build and deployment → Source →
"GitHub Actions"**.

That's the only setting. The workflow in `.github/workflows/deploy.yml` does
the rest. Watch it run under the **Actions** tab. When it goes green the site
is live at `https://YOUR-USERNAME.github.io/rameen-portfolio/`.

> If that first URL loads with no styling or images, it's the sub-path: see
> **Troubleshooting** below. Connecting the custom domain in step 4 removes
> the sub-path entirely, so it's usually simplest to just do step 4.

## 4. Connect the domain.com domain

### 4a. Tell GitHub the domain

Repo → **Settings → Pages → Custom domain** → type the domain (for example
`rameenjafri.com`) → **Save**.

This writes a `CNAME` file into the repo. Leave it there; it's how Pages knows
which domain to answer for.

### 4b. Add the DNS records at domain.com

Sign in to domain.com → **My Account → Domains** → click the domain →
**DNS & Nameservers → DNS Records**.

Add **four A records**, all with host `@` (some panels show this as blank or as
the domain itself), TTL default:

| Type | Host | Points to |
|---|---|---|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |

Then **one CNAME record** so the `www` version works too:

| Type | Host | Points to |
|---|---|---|
| CNAME | `www` | `YOUR-USERNAME.github.io` |

The trailing dot on `YOUR-USERNAME.github.io.` is fine if domain.com adds one.

**Delete any existing A record or CNAME for `@` or `www`** first, including the
parking page domain.com sets up by default. Two conflicting records for the same
host is the single most common reason this doesn't work.

### 4c. Wait, then turn on HTTPS

DNS takes anywhere from ten minutes to a few hours to propagate. Check progress:

```bash
dig +short rameenjafri.com
```

When that prints the four `185.199.x.153` addresses, go back to
**Settings → Pages** and tick **Enforce HTTPS**. If the box is greyed out,
GitHub is still issuing the certificate; check again in an hour.

### 4d. Update the site's own URL

Open [`content/site.ts`](content/site.ts), set `siteUrl` to the real domain, then:

```bash
cd /Users/main/rameen-portfolio && git add -A && git commit -m "Set the live domain" && git push
```

`siteUrl` is what social previews and search engines use. Wrong value means
link previews point at the wrong place.

---

## Publishing changes later

Any edit, then:

```bash
cd /Users/main/rameen-portfolio && git add -A && git commit -m "Update photos" && git push
```

The Actions tab shows the deploy. Live in about two minutes.

If you changed anything in `content/site.ts` that appears on the résumé or comp
card, rebuild those PDFs first:

```bash
cd /Users/main/rameen-portfolio && npm run build && npm run downloads
```

---

## Troubleshooting

**Site loads as unstyled text at `username.github.io/rameen-portfolio/`.**
The site is built for a domain root, not a sub-path. Connecting the custom
domain (step 4) fixes it. If you want the `github.io` URL to work properly on
its own instead, add `basePath: "/rameen-portfolio"` to
[`next.config.ts`](next.config.ts) and push. Remove it again when you connect
the domain.

**Actions tab shows a red X.** Click the run, then the failed step. A failure
in `npm ci` means `package-lock.json` wasn't committed; a failure in
`npm run build` will name the file and line.

**Custom domain shows "improperly configured".** Almost always a leftover
parking record at domain.com. Re-check that `@` has exactly the four A records
above and nothing else.

**Changes don't appear.** Hard-reload with `Cmd+Shift+R`. Pages caches
aggressively for about ten minutes.

**"Domain is already taken by another repository".** The domain is still
attached to a different GitHub repo or account. Remove it there first.
