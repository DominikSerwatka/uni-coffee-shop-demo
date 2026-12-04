# Kawiarnia Pod Indeksem

Prosta strona internetowa fikcyjnej kawiarni obok kampusu uczelni, przygotowana jako projekt demonstracyjny do pokazu wdrożenia na platformie Vercel.

## Stack technologiczny

- Vite 6 + React 19 (JavaScript, `.jsx`)
- Tailwind CSS 3 + PostCSS + Autoprefixer
- React Router 7 (`createBrowserRouter`)
- Lucide React (ikony)
- ESLint 9 (flat config) + Prettier

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Aplikacja uruchomi się domyślnie pod adresem `http://localhost:5173`.

## Build i podgląd produkcyjny

```bash
npm run build
npm run preview
```

Dodatkowe skrypty:

- `npm run lint` — sprawdzenie kodu ESLintem
- `npm run format` — formatowanie kodu Prettierem

## Edycja treści

Wszystkie dane kawiarni (nazwa, slogan, kontakt, godziny otwarcia, polecane pozycje, pełne menu) znajdują się w jednym pliku: `src/data/cafe.js`.

## Wdrożenie na Vercel

1. Wypchnij repozytorium na GitHuba.
2. W panelu Vercel wybierz **Add New… → Project** i zaimportuj repozytorium z GitHuba.
3. Sprawdź ustawienia projektu (Vercel wykryje je automatycznie):
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Kliknij **Deploy**.

Plik `vercel.json` zawiera regułę rewrite dla SPA z wyłączeniem `/api/*`, dzięki czemu odświeżenie podstrony `/menu` nie zwraca błędu 404, a endpoint `/api/votes` trafia do Vercel Function.

## Głosowanie i baza danych

Sekcja „Głosuj na kawę dnia” korzysta z Vercel Function w `api/votes.js` oraz bazy Upstash Redis (klucz hash `votes`).

Lokalnie polecenie `npm run dev` uruchamia wyłącznie frontend (Vite) i **nie** serwuje katalogu `api/`. Aby testować pełną aplikację wraz z API lokalnie, użyj Vercel CLI:

```bash
npm i -g vercel
vercel link
vercel env pull .env.local
vercel dev
```

Bez podłączonej bazy endpoint `/api/votes` zwraca status `503`, a frontend wyświetla czytelny komunikat o braku połączenia z bazą danych.
