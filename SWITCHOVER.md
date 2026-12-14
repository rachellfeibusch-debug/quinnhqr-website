# Domain switch-over checklist (www.quinnhqr.com)

Do these steps only when Rachel says the domain is being switched over.
Until then the site is tested at `https://rachellfeibusch-debug.github.io/quinnhqr-website/`.

## In the repository
1. **404 page links.** `404.html` uses root-relative links that start with `/quinnhqr-website/`, because GitHub Pages shows the 404 page at whatever address was mistyped.
   Replace every `/quinnhqr-website/` in `404.html` with `/` (stylesheet, script, favicons, logo, menu, footer and the home-page button).
2. **CNAME file.** Add a file called `CNAME` in the root folder containing exactly one line: `www.quinnhqr.com`.
   (Alternatively, set the custom domain in GitHub: Settings → Pages → Custom domain, which creates the same file.)
3. Commit and push to `main`.

## At GoDaddy (DNS)
Change **only** these records:
- **A records** for `@` (the bare domain) pointing to GitHub Pages:
  `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- **CNAME record** for `www` pointing to `rachellfeibusch-debug.github.io`

**Never touch the MX records** or any other email records (such as TXT/SPF, DKIM or autodiscover). Kevin's email runs on this domain.

## In GitHub
4. Settings → Pages: once the DNS check passes, tick **Enforce HTTPS**.
5. Check https://www.quinnhqr.com, https://quinnhqr.com (should redirect to www), a mistyped address (404 page should be styled), and send a test email to kevin@quinnhqr.com.
