# Yoru

A responsive anime discovery application built with Next.js, React and TypeScript. Metadata and upcoming airing times are fetched directly from the public AniList GraphQL API in the browser. Watchlists are stored on the current device; clearing browser data removes them. No account, database, or server-side synchronization is implemented.

## Running

```sh
npm install
npm run dev
npm run build
npm run lint
```

No environment variables are required. AniList and its image CDN must be accessible to the visitor. AniList rate limits and outages can affect discovery. Images and metadata belong to their respective owners.

## Playback and Vidy

The watch route embeds Vidy’s anime player using the AniList ID from the current title: `https://www.vidy.st/anime/{anilistId}/1`. Episode selection is enabled in the player. Vidy controls stream, subtitle, and episode availability; Yoru does not proxy or host media.

Vidy’s embed documentation requires a cross-origin iframe without a `sandbox` attribute. The player iframe intentionally omits that attribute and uses Vidy’s documented permissions: `allow="encrypted-media; autoplay *; fullscreen *"`. Autoplay remains off unless the provider enables it through the embed URL.
