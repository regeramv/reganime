# KAIRO

KAIRO is the renamed YORU anime discovery application, retaining the YORU-style responsive layout. Metadata and upcoming airing times are fetched from the public AniList GraphQL API in the browser. Watchlists are stored on the current device; clearing browser data removes them. Google sign-in is available for account access, but there is no database or server-side watchlist synchronization.

## Running

```sh
npm install
npm run dev
npm run build
npm run lint
```

AniList, Vidy, Jikan, and their image CDNs must be accessible to the visitor. Rate limits and outages can affect discovery and playback. Images and metadata belong to their respective owners.

## Google sign-in and admin access

Copy `.env.example` to `.env.local` and configure the Google OAuth credentials and a random `NEXTAUTH_SECRET`. Do not commit secret values or paste them into chat. For production, set `NEXTAUTH_URL` to the site’s HTTPS origin.

In Google Cloud Console, configure the OAuth consent screen and add this authorized redirect URI for the production site:

```text
https://kairomv.vercel.app/api/auth/callback/google
```

Set `ADMIN_GOOGLE_EMAILS` to a comma-separated allowlist of approved Google email addresses. The allowlist is checked on the server for every admin request; an empty or missing allowlist denies all admin access. `/admin` requires a verified Google email on that list. Other Google accounts can still use ordinary sign-in but cannot view admin content.

For a new local secret, you can generate one with:

```sh
openssl rand -base64 32
```

## Playback and fallbacks

The watch route embeds Vidy’s anime player using the AniList ID from the current title: `https://www.vidy.st/anime/{anilistId}/1`. Episode selection and autoplay are enabled. Vidy controls stream, subtitle, and episode availability; KAIRO does not proxy or host media.

Vidy’s embed documentation uses a cross-origin iframe without a `sandbox` attribute. The player iframe intentionally omits that attribute and uses Vidy’s documented permissions: `allow="encrypted-media; autoplay *; fullscreen *"`. An **Open Vidy in a new tab** link is also provided because an outer preview iframe can impose restrictions that the app cannot change.

If Vidy does not report playback activity within 12 seconds, the player checks Jikan and displays official streaming links returned by Jikan, along with a retry option. Jikan is a metadata API, not a video host: it can supply episode information and official watch links, but it cannot provide the episode video itself. If Jikan is unavailable, the Vidy new-tab link remains available.
