# Koomiksi scraper

See on TypeScriptis kirjutatud lihtne veebiscraper, mis võtab veebilehelt koomiksi info.

Projekt ei kasuta XKCD veebilehte.

## Mida script teeb?

Script avab veebilehe:

```txt
https://poorlydrawnlines.com/comic/
```

Seejärel otsib script HTML-ist:

- koomiksi pealkirja
- koomiksi pildi lingi
- allika URL-i
- scrapimise aja

Tulemus salvestatakse faili:

```txt
output/comic.json
```

## Paigaldamine

```bash
npm install
```

## Käivitamine

```bash
npm start
```

## Build

```bash
npm run build
```

## Kasutatud tehnoloogiad

- TypeScript
- Node.js fetch
- Cheerio

## Näidistulemus

```json
{
  "source": "https://poorlydrawnlines.com/comic/",
  "title": "Poorly Drawn Lines",
  "imageUrl": "https://...",
  "scrapedAt": "2026-03-28T12:00:00.000Z"
}
```
