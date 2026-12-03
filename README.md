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

## Playback and Anikoto

There is no authorized playback provider configured. AniList provides metadata, not licensed episodes. Publicly discoverable third-party Anikoto APIs include reverse-engineered and scraped endpoints; their licensing, allowed use and source authorization could not be verified. This application deliberately does not use those endpoints, proxy streams, bypass restrictions, or assert subtitle/dub availability. Playback, episode lists, progress, and accounts require a separately authorized integration and remain unimplemented. See https://github.com/Shineii86/AniKotoAPI and https://anilist.gitbook.io/anilist-apiv2-docs/ for context.
