# Atlas Training

Single-file web app for periodized marathon and off-season training: a running plan, a strength plan for each phase, weekly check-ins that adjust the next week's load, and Strava and Oura sync. There's no build step and no server. Data stays in each user's browser.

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
