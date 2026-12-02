# Northfield Android app setup (no Android Studio)

This project is a Node.js/Express + MongoDB school portal with a static HTML/CSS/JS frontend. The PWA files added here make the existing portal installable and ready for Android packaging.

## What was added

- `public/manifest.json` — Northfield app identity, standalone display and app icons.
- `public/service-worker.js` — service worker registration. The app remains online-first; private API responses are deliberately not cached.
- `public/icons/` — 192px, 512px and maskable app icons.
- PWA metadata on the public HTML pages.
- Mobile bottom navigation for signed-in portals.

## Deploy

1. Do not upload your local `.env` file to GitHub. Keep production secrets in Render Environment settings.
2. Commit and push the project changes to the same GitHub repository connected to Render.
3. Wait for the Render deployment to finish.
4. Verify these URLs return successfully:
   - `/manifest.json`
   - `/service-worker.js`
   - `/icons/icon-192.png`
   - `/icons/icon-512.png`
5. Open the site in Android Chrome and use **Install app** / **Add to Home screen** to test the PWA.

## Create Android packages

1. Open https://www.pwabuilder.com/ and enter the deployed HTTPS website URL.
2. Run the PWA checks and resolve any reported manifest/icon requirements.
3. Choose **Package for stores** → **Android**.
4. Select the Trusted Web Activity package option if offered, and set the application ID to a permanent reverse-domain ID you control (example only: `com.yourorganization.northfield`). Do not change it after publishing.
5. Generate the package. Download the APK for direct device testing and the AAB for Google Play submission, if both formats are offered by the current packaging flow.
6. Follow PWABuilder's instructions to publish the generated Digital Asset Links file at `/.well-known/assetlinks.json` on the website. Use the exact signing certificate fingerprint from the generated package. Do not copy a placeholder fingerprint.
7. Test the APK on a physical Android device before submitting the AAB to Play Console.

## Important limitations

- This packages the existing web application in an Android app shell; it is not a Kotlin/Jetpack Compose rewrite.
- The app needs internet access because the Express API and MongoDB are hosted remotely. Authenticated API responses are not cached offline.
- Push notifications, native camera/file integrations and offline data sync are not configured in this first packaging stage.
- Google Play publishing requires a Play Console developer account and compliance with current Play policies.
