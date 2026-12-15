# project-atlas

Evidence-based adaptive endurance and resistance training platform. Single-file web app for periodized marathon and off-season training: a running plan, a strength plan for each phase, weekly check-ins that adjust the next week's load, and Strava and Oura sync.

## Deploy (GitHub Pages)
1. Push this repo to GitHub.
2. Go to Settings → Pages → Source: *Deploy from a branch* → `main` / root.
3. Open `https://<your-username>.github.io/project-atlas/`.

## Connect data
- **COROS:** in the COROS app, turn on sync to Strava. COROS has no public API.
- **Strava:** create an app at strava.com/settings/api and set the callback domain to `<your-username>.github.io`. Then enter the Client ID and Secret under *Settings & sync*.
- **Oura:** create an app at cloud.ouraring.com/oauth/applications, with the app's URL as the redirect URI. If your browser blocks the Oura request, enter HRV, resting HR and sleep by hand.

Anyone can use the app with their own profile, or generate a plan from their own dates and volume.
Not medical advice.

## Oura relay (one-time, free)
Oura's API doesn't accept requests straight from a web page, so a tiny Cloudflare Worker passes them along. It's read-only and stores nothing.
1. Sign up at dash.cloudflare.com (free).
2. Go to **Workers & Pages → Create → Create Worker**, name it `atlas-oura`, then click **Deploy**.
3. Click **Edit code**, replace everything with the contents of [`oura-relay/worker.js`](oura-relay/worker.js), and click **Deploy**.
4. Copy the worker's URL (`https://atlas-oura.<you>.workers.dev`) into Atlas → **Settings & sync → Oura → Relay URL**.
5. Enter your Oura Client ID, tap **Connect Oura** and approve. After that, tap **Sync Oura** any time.

If you host Atlas somewhere else, add that site's address to `ORIGINS` at the top of `worker.js`.
