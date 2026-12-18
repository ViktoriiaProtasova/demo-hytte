# Demo: Fjordhytter Senja (hytteutleie)

Demo-nettside for webdesign-bedriften min (ENK, Finnsnes). Fiktiv bedrift, tydelig merket "Demo" på alle sider.

## Teknologi
- Astro (siste versjon), HTML, CSS, vanlig JavaScript. Ikke React eller andre bibliotek uten å spørre.
- Node.js 24. Windows og PowerShell.
- Statisk side, ingen adapter.

## Sider (src/pages)
- `index.astro` – Forside
- `hytter.astro` – Hytter, med knapp til kontaktskjemaet per hytte (`/kontakt/?hytte=<slug>`)
- `opplevelser.astro` – Opplevelser
- `kontakt.astro` – Forespørselsskjema (ikke booking), sendes til Web3Forms
- `404.astro` – Feilside, bruker `noCanonical`

Alle sider bruker `src/layouts/Layout.astro` med props `title`, `description` (påkrevd, unik, maks 155 tegn), `image` (valgfri) og `noCanonical` (valgfri).

## Data
- `src/data/hytter.ts` – hyttene (slug, navn, pris, sengeplasser osv.)
- `src/data/opplevelser.ts` – opplevelsene
- `src/data/site.ts` – felles innstillinger, blant annet `contactEmail` (fiktiv, byttes for en kunde)

## Skjema (Web3Forms)
- Access key ligger i `.env` som `PUBLIC_WEB3FORMS_KEY`. Aldri skriv nøkkelen i koden eller i andre filer.
- `.env` er i `.gitignore`. `.env.example` viser hvilke variabler som trengs.
- Ved bygg på Cloudflare må variabelen settes som Build variable (Settings → Build → Build variables),
  ikke som runtime-variabel eller secret. Astro skriver nøkkelen inn i koden under bygget, og `.env` ligger ikke i Git.

## SEO og sikkerhet
- `site` i `astro.config.mjs` brukes til canonical og Open Graph (absolutte URL-er).
- `trailingSlash: 'always'`: alle interne lenker skal slutte med `/` (f.eks. `/hytter/`).
  I `npm run dev` og `npm run preview` gir adresser uten `/` Astros standard 404. Det er forventet.
- `<meta name="robots" content="noindex">` på alle sider fordi dette er en demo.
- `public/_headers`: sikkerhetshoder (CSP med `frame-ancestors`, `base-uri`, `form-action`). Ikke legg til `script-src` uten å spørre.

## Deploy
- Cloudflare Workers med statiske filer fra `dist/` (`wrangler.jsonc`, `not_found_handling: "404-page"`).
- Deployes automatisk fra GitHub (`main`).

## Regler
- Mobil først. God kontrast, semantisk HTML, alt-tekst på bilder, lang="nb".
- Kommentarer i koden på norsk. Navn på variabler, funksjoner og commit-meldinger på engelsk.
- Hemmeligheter kun i `.env`. Ikke skriv nøkler eller personlige data i kode, commits eller dokumentasjon.
- Én liten oppgave om gangen, og én oppgave per commit. Ikke endre filer jeg ikke har bedt om.
- Kjør `npx astro check` og `npm run build` før commit.
- Ikke kjør `npm audit fix --force`.
- Forklar endringene kort på ukrainsk.
- Ikke start eller stopp dev-serveren. Den kjører allerede i et eget vindu.
