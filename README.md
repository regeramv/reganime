# KAIRO

KAIRO is the renamed YORU anime discovery application, retaining the YORU-style responsive layout. Metadata and upcoming airing times are fetched from the public AniList GraphQL API in the browser. Watchlists are stored on the current device; clearing browser data removes them. No account, database, or server-side synchronization is implemented.

## Running

```sh
npm install
npm run dev
npm run build
npm run lint
```

No environment variables are required. AniList, Vidy, Jikan, and their image CDNs must be accessible to the visitor. Rate limits and outages can affect discovery and playback. Images and metadata belong to their respective owners.

## Playback and fallbacks

The watch route embeds Vidy’s anime player using the AniList ID from the current title: `https://www.vidy.st/anime/{anilistId}/1`. Episode selection and autoplay are enabled. Vidy controls stream, subtitle, and episode availability; KAIRO does not proxy or host media.

Vidy’s embed documentation uses a cross-origin iframe without a `sandbox` attribute. The player iframe intentionally omits that attribute and uses Vidy’s documented permissions: `allow="encrypted-media; autoplay *; fullscreen *"`. An **Open Vidy in a new tab** link is also provided because an outer preview iframe can impose restrictions that the app cannot change.

If Vidy does not report playback activity within 12 seconds, the player checks Jikan and displays official streaming links returned by Jikan, along with a retry option. Jikan is a metadata API, not a video host: it can supply episode information and official watch links, but it cannot provide the episode video itself. If Jikan is unavailable, the Vidy new-tab link remains available.
