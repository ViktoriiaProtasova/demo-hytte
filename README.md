# Fjordhytter Senja (demo)

Demo-nettside for hytteutleie på Senja, laget for å vise frem webdesign. **Fjordhytter Senja er en fiktiv bedrift**: hyttene, prisene, omtalene og kontaktinformasjonen finnes ikke, og alt er tydelig merket «Demo» på nettsiden.

Sider: Forside, Hytter, Opplevelser og Kontakt (forespørselsskjema, ikke booking).

## Teknologi

- [Astro](https://astro.build) med HTML, CSS og vanlig JavaScript
- Node.js 24
- Skjemaet på kontaktsiden sendes via [Web3Forms](https://web3forms.com)

## Kjøre lokalt

```sh
npm install
npm run dev
```

Nettsiden kjører da på <http://localhost:4321>.

Andre kommandoer:

| Kommando          | Hva den gjør                                  |
| :---------------- | :-------------------------------------------- |
| `npm run check`   | Typesjekk og diagnostikk med `astro check`    |
| `npm run build`   | Bygger den ferdige nettsiden til `dist/`      |
| `npm run preview` | Viser den bygde nettsiden lokalt              |

## Miljøvariabler

Kontaktskjemaet trenger en access key fra Web3Forms. Kopier `.env.example` til `.env` og fyll inn nøkkelen:

```sh
cp .env.example .env
```

`.env` skal aldri legges inn i git (den står i `.gitignore`). Uten nøkkel vises en melding på kontaktsiden om at skjemaet ikke er satt opp.

## Bilder

Landskapsbildene er fra [Unsplash](https://unsplash.com). Bildene av hyttene og noen av aktivitetsbildene er KI-generert. Se [CREDITS.md](CREDITS.md) for fotografer og kilder til hvert bilde.
