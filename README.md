# Ronna website

Live: https://nasibulloh.github.io/ronna-web/

The website of Ronna, a full-cycle IT company. The interface language is Uzbek.

## Structure

| Path | What it holds |
| --- | --- |
| `site/index.html` | Entry page and the opening loader |
| `site/src/page` | Home page: markup, styles, animation engine, dust signs |
| `site/public/services` | One page per service |
| `site/public/contact` | Contact page |
| `site/public/404.html` | Not-found page, also redirects older addresses |
| `site/public/_blocks` | Shared parts: pages, service types, dust effects, screens |
| `site/public/_ds` | Design system tokens and styles |
| `build.sh` | Builds the site into `site-<time>/ronna-web` |

The built site is on the `gh-pages` branch.

## Development

```bash
npm install
npm run dev
npm run build
```

## Status

- The contact details are samples.
- The request form is not connected yet: nothing is sent anywhere.
