BTPS COAL MOBILE LAUNCHER  (the "app" people install; the address lives in ONE file)
==========================================================================================
How it works
  People install this launcher once (Add to Home Screen). It looks like a normal app (own icon, full screen, no browser bar).
  Each time it opens it reads config.json, takes the "url" from there and shows your Apps Script mobile page inside itself.
  When you redeploy and the URL changes, you edit ONLY the "url" in config.json. Nobody has to reinstall or receive a new link.

STEP 1 - one-time: update the Apps Script (Code.gs in this build already has the change)
  Paste the new Code.gs + MobileForm.html into Apps Script, then Deploy > Manage deployments > pencil icon > Version: New version > Deploy.
  (The page must be allowed to open inside the launcher: Code.gs now sets XFrameOptionsMode.ALLOWALL.)

STEP 2 - one-time: put THIS FOLDER (the one that has index.html directly inside it - not the zip, not a parent folder) on any free HTTPS website, e.g.
  * GitHub Pages  (create a repo, upload these files, Settings > Pages > deploy from main).  URL like https://yourname.github.io/btps/
  * or Netlify Drop (drag this folder onto app.netlify.com/drop), Cloudflare Pages, or any web host.
  The launcher address (that website URL) is the ONLY address you ever give to people - it never changes.

STEP 3 - put the Apps Script web-app URL in config.json  ("url": "https://script.google.com/macros/s/....../exec")
  Upload/edit config.json on your host (on GitHub: open config.json > pencil > Commit). Done - live in about a minute.

STEP 4 - people install it
  Android (Chrome): open the launcher address > menu (three dots) > "Install app" / "Add to Home screen".
  iPhone (Safari): open the address > Share > "Add to Home Screen".

LATER, after every redeploy
  Best: Deploy > Manage deployments > pencil > New version. The /exec URL then does NOT change at all and you need not touch anything.
  If you ever create a "New deployment" (new URL): change "url" in config.json. That's all.

If the page shows blank inside the app
  Set  "mode": "redirect"  in config.json (opens the page directly; the browser bar may show on some phones).
  Make sure the Apps Script deployment is "Execute as: Me" and "Who has access: Anyone" as before.

If Netlify says "Deploy failed ... building site": you dropped the wrong thing. Unzip first, then drop only the MobileLauncher folder
(open it - you must see index.html, config.json, sw.js directly inside). Do not drop the zip, the AppsScript_update folder or the BTPS project folder.
