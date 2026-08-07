# Putting the site online

Free hosting on GitHub Pages, pointed at the domain.com domain. Free HTTPS too.
Once this is set up, every `git push` republishes the site in about two minutes.

The repository is named `RameenJa.github.io` on purpose. A repo with that exact
name is served at the **root** of the domain, so the site works properly at
`https://rameenja.github.io` with no sub-path and no extra configuration.

The git remote is already set. You need to do step 1 (sign in), step 2 (create
the repo) and step 5 (DNS). Everything else is one command.

---

## 1. Sign in to GitHub from the terminal

Run this and follow the prompts — pick **GitHub.com**, **HTTPS**, and
**"Login with a web browser"**. It prints a code, opens GitHub, and you paste
the code there.

```bash
env -u GITHUB_TOKEN gh auth login
```

This stores a token in the Mac keychain. Your password is never typed into a
terminal and never leaves the machine.

### Why `env -u GITHUB_TOKEN`

This Mac exports `GITHUB_TOKEN` on line 1 of `~/.zshrc`. That token belongs to
the **mohltbot** automation account, and `gh` prefers an environment token over
anything you log in with — which is why a plain `gh auth login` answers:

> The value of the GITHUB_TOKEN environment variable is being used for
> authentication.

`env -u GITHUB_TOKEN` clears it for that single command only.

**Do not delete the line from `~/.zshrc`.** The scheduled tasks and autopush on
this machine depend on it. Every `gh` and `git push` command in this guide is
prefixed the same way, so the two accounts never collide.

> No `gh` installed? `brew install gh` first.

## 2. Create the repository

```bash
env -u GITHUB_TOKEN gh repo create RameenJa.github.io --public --description "Rameen Jafri — acting and modelling portfolio"
```

Or on the web: **[github.com/new](https://github.com/new)**, name it exactly
`RameenJa.github.io`, leave it **Public** (Pages is free on public repos), and
do **not** tick "Add a README", ".gitignore" or "license" — this folder already
has files and those would collide.

## 3. Push

```bash
cd /Users/main/rameen-portfolio && env -u GITHUB_TOKEN git push -u origin main
```

## 4. Turn Pages on

In the repo: **Settings → Pages → Build and deployment → Source →
"GitHub Actions"**.

That's the only setting. The workflow in `.github/workflows/deploy.yml` does
the rest. Watch it under the **Actions** tab. When it goes green the site is
live at `https://rameenja.github.io`.

Or from the terminal:

```bash
env -u GITHUB_TOKEN gh api -X POST repos/RameenJa/RameenJa.github.io/pages -f build_type=workflow
```

## 5. Connect the domain.com domain

This step is optional. The site is already live and free at
`rameenja.github.io`. Do this when you want it on your own domain.

### 5a. Tell GitHub the domain

Repo → **Settings → Pages → Custom domain** → type the domain (for example
`rameenjafri.com`) → **Save**.

This writes a `CNAME` file into the repo. Leave it there; it's how Pages knows
which domain to answer for.

### 5b. Add the DNS records at domain.com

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
| CNAME | `www` | `RameenJa.github.io` |

The trailing dot on `RameenJa.github.io.` is fine if domain.com adds one.

**Delete any existing A record or CNAME for `@` or `www`** first, including the
parking page domain.com sets up by default. Two conflicting records for the same
host is the single most common reason this doesn't work.

### 5c. Wait, then turn on HTTPS

DNS takes anywhere from ten minutes to a few hours to propagate. Check progress:

```bash
dig +short rameenjafri.com
```

When that prints the four `185.199.x.153` addresses, go back to
**Settings → Pages** and tick **Enforce HTTPS**. If the box is greyed out,
GitHub is still issuing the certificate; check again in an hour.

### 5d. Update the site's own URL

Open [`content/site.ts`](content/site.ts), set `siteUrl` to the real domain, then:

```bash
cd /Users/main/rameen-portfolio && git add -A && git commit -m "Set the live domain" && env -u GITHUB_TOKEN git push
```

`siteUrl` is what social previews and search engines use. Wrong value means
link previews point at the wrong place.

---

## Publishing changes later

Any edit, then:

```bash
cd /Users/main/rameen-portfolio && git add -A && git commit -m "Update photos" && env -u GITHUB_TOKEN git push
```

The Actions tab shows the deploy. Live in about two minutes.

If you changed anything in `content/site.ts` that appears on the résumé or comp
card, rebuild those PDFs first:

```bash
cd /Users/main/rameen-portfolio && npm run build && npm run downloads
```

---

## Troubleshooting

**Site loads as unstyled text.** This only happens if the repo is named
something other than `RameenJa.github.io`, which puts the site on a sub-path
the build doesn't expect. Rename it in **Settings → General**, or add
`basePath: "/<repo-name>"` to [`next.config.ts`](next.config.ts).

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
