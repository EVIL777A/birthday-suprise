# Ammu's 3-in-1 Birthday Surprise — Protected Edition

## What's included
- `index.html`, `css/style.css`, `js/script.js`: the three birthday experiences.
- `assets/`: the three supplied Ammu photos and original Free Fire image.
- `login.html`, `css/login.css`, `js/login.js`: password entry screen.
- `functions/_middleware.js`: protects all website pages and image assets.
- `functions/api/login.js`: checks the password server-side and issues a signed session cookie.

## Hosting requirement
Deploy this folder to **Cloudflare Pages with Functions enabled**. Do not use ordinary GitHub Pages for this protected version: GitHub Pages cannot run the server-side password check. Your GitHub source repository can remain private.

## Cloudflare setup
1. Keep the GitHub repository private.
2. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git** and connect the repository.
3. Choose `main`, framework preset **None**, leave the build command empty, and set the build output directory to `/` (repository root).
4. After the first deployment, open the Pages project settings and find **Variables and Secrets**.
5. Add these as encrypted Production secrets:
   - `BIRTHDAY_PASSWORD` = `HD777`
   - `SESSION_SECRET` = a newly generated random string of at least 32 characters. Do not use `HD777` for this secret.
6. Save and redeploy. Open the Pages URL. It should show the password screen.
7. Test in an incognito window. The home page and direct image URLs should redirect to login until a valid session is set.

## Security
- `HD777` is short; a longer, unique password is safer. Anyone who knows the password can enter.
- The password is not included in client-side HTML or JavaScript.
- A successful login creates an HttpOnly, Secure, SameSite=Lax cookie that expires after 12 hours.
- Keep the GitHub repository private and do not enable public GitHub Pages for it.
- Do not commit secrets into the repository.
- Updating the password means changing the `BIRTHDAY_PASSWORD` secret in Cloudflare and redeploying.

## Local preview
Opening `index.html` directly only previews the birthday content; it does not run the server-side access gate. Test authentication on a Cloudflare Pages deployment.

## Android
Open the deployed Cloudflare Pages URL in Chrome and enter the password. Share the URL and password privately with Ammu. The gallery's add-photo control previews selected extra images on that device only; it does not upload them permanently.

## Images
The supplied files are included as provided:
- `assets/ammu-portrait.jpg`
- `assets/ammu-mint.jpg`
- `assets/ammu-celebration.jpg`
- `assets/ff-memory.png`
