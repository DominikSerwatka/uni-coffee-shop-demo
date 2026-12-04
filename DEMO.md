# Ściąga na pokaz na żywo (Vercel)

Zestaw gotowych zmian do szybkiego wklejenia podczas prezentacji wdrożenia na Vercelu.

---

## 1. Uwagi kolegi na osobnej gałęzi (Preview Deployment + Pull Request)

Utwórz nową gałąź:

```bash
git checkout -b feature/uwagi-klienta
```

### 1a. Dodanie nowej pozycji do menu („Sernik baskijski”)

**Plik:** `src/data/cafe.js`  
W tablicy `menuCategories`, wewnątrz kategorii `id: 'ciasta'` (`items`), dopisz obiekt:

```js
      {
        id: 'sernik-baskijski',
        name: 'Sernik baskijski',
        description: 'Kremowy sernik o mocno skarmelizowanym wierzchu, podawany z sosem malinowym.',
        price: 19,
      },
```

### 1b. Zmiana godzin otwarcia w sobotę

**Plik:** `src/data/cafe.js`  
W tablicy `openingHours` zamień wpis dla soboty (`id: 'saturday'`):

```js
  {
    id: 'saturday',
    days: 'Sobota',
    hours: '8:30 – 21:00',
  },
```

### 1c. Wyraźniejszy przycisk „Zobacz menu” w sekcji Hero

**Plik:** `src/components/Hero.jsx`  
Zamień komponent `<Link to="/menu" ...>` na bardziej wyrazisty przycisk:

```jsx
<Link
  to="/menu"
  className="inline-flex items-center gap-2.5 rounded-xl bg-caramel-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-caramel-600/30 ring-2 ring-caramel-400/50 transition-colors hover:bg-caramel-400"
>
  <span>Zobacz menu</span>
  <ArrowRight className="h-5 w-5" aria-hidden="true" />
</Link>
```

Zacommituj i wypchnij gałąź, a następnie otwórz Pull Request na GitHubie — Vercel automatycznie wygeneruje URL podglądu (Preview Deployment).

```bash
git add .
git commit -m "Uwagi klienta: sernik baskijski, godziny w sobotę i przycisk w hero"
git push -u origin feature/uwagi-klienta
```

---

## 2. „Zła” zmiana do pokazu Instant Rollback

Zmiana buduje się bez błędów, ale psuje treść widoczną od razu na stronie głównej (kawiarnia wygląda na zamkniętą we wszystkie dni).

**Plik:** `src/data/cafe.js`  
Podmień tablicę `openingHours` na:

```js
export const openingHours = [
  {
    id: 'weekdays',
    days: 'Poniedziałek – Piątek',
    hours: 'Zamknięte',
  },
  {
    id: 'saturday',
    days: 'Sobota',
    hours: 'Zamknięte',
  },
  {
    id: 'sunday',
    days: 'Niedziela',
    hours: 'Zamknięte',
  },
];
```

_(Alternatywnie można też ustawić `price: 0` we wszystkich obiektach w `featuredItems` w `src/data/cafe.js`, żeby na stronie głównej pojawiły się ceny `0 zł`.)_

Wypchnij zmianę na `main`:

```bash
git add src/data/cafe.js
git commit -m "Aktualizacja godzin otwarcia"
git push
```

Po wdrożeniu na produkcję pokaż błąd na stronie, wejdź w **Vercel → Deployments**, wybierz poprzednie poprawne wdrożenie i kliknij **Instant Rollback**.

---

## 3. Zmiana psująca build (ochrona produkcji)

Zmiana celowo wywołuje błąd bundlera Vite, żeby pokazać, że nieudany build **nie podmienia** działającej wersji produkcyjnej.

**Plik:** `src/App.jsx`  
Na samej górze pliku dopisz import nieistniejącego pliku:

```js
import NieistniejacyKomponent from './components/NieistniejacyKomponent.jsx';
```

Zacommituj i wypchnij:

```bash
git add src/App.jsx
git commit -m "Test zepsutego buildu"
git push
```

Pokaż log błędu w zakładce **Deployments** na Vercelu oraz odśwież stronę produkcyjną — nadal działa poprzednia wersja. Po pokazie usuń tę linijkę i wypchnij poprawkę (lub cofnij commit).

---

## 4. Dodanie Vercel Analytics i Speed Insights na żywo

1. Zainstaluj pakiety:

```bash
npm i @vercel/analytics @vercel/speed-insights
```

2. Podmień zawartość pliku **`src/main.jsx`** na:

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Analytics />
    <SpeedInsights />
  </StrictMode>
);
```

3. Zacommituj i wypchnij zmiany:

```bash
git add package.json package-lock.json src/main.jsx
git commit -m "Dodaj Vercel Analytics i Speed Insights"
git push
```

4. **WAŻNE — włącz funkcje w panelu Vercela:**
   - Wejdź w projekt na Vercelu → zakładka **Analytics** → kliknij **Enable**.
   - Wejdź w zakładkę **Speed Insights** → kliknij **Enable**.
   - Otwórz stronę (np. z kodu QR na telefonach) i przeklikaj podstrony, żeby po chwili pojawiły się pierwsze dane.

---

## 5. Zmienna środowiskowa dla środowiska Preview (baner testowy)

1. W panelu Vercela wejdź w **Settings → Environment Variables**.
2. Dodaj nową zmienną:
   - **Key:** `VITE_ENV_BANNER`
   - **Value:** `WERSJA TESTOWA`
   - **Environments:** zaznacz **tylko `Preview`** (odznacz `Production` i `Development`).
3. Kliknij **Save**.
4. Ponieważ Vite wstrzykuje zmienne `VITE_*` w czasie budowania, zrób **Redeploy** wdrożenia Preview (albo wypchnij nowy commit na gałąź roboczą).
5. Porównaj oba adresy:
   - na **Preview** u góry strony wyświetla się wyraźny pomarańczowy pasek `WERSJA TESTOWA`,
   - na **Production** paska nie ma.

---

## 6. Głosowanie na kawę dnia + Upstash Redis (Vercel Functions i Storage)

> **Przed zajęciami:** wyzeruj stare wyniki w konsoli Upstash (zakładka **CLI**):
>
> ```redis
> DEL votes
> ```

### Przebieg pokazu krok po kroku

1. **Pierwsze wdrożenie bez bazy danych:**
   - Wypchnij gałąź `feature/coffee-vote` (lub zmerguj do `main`) zanim podłączysz bazę.
   - Otwórz stronę i przewiń do sekcji **„Głosuj na kawę dnia”** (`#glosowanie`) — wyświetla się estetyczny komunikat: _„Głosowanie chwilowo niedostępne – baza danych nie jest jeszcze podłączona”_.
   - Otwórz w przeglądarce `/api/votes` — pokaż odpowiedź JSON `{"error":"Baza danych nie jest podłączona"}` ze statusem HTTP **503**.
2. **Podłączenie bazy przez Vercel Storage:**
   - W panelu Vercela wejdź w **Storage** → wybierz istniejącą bazę **Upstash Redis** → kliknij **Connect Project**.
   - Wybierz ten projekt i zaznacz środowiska **Production** oraz **Preview**, a następnie zatwierdź.
3. **Automatyczne zmienne środowiskowe:**
   - Wejdź w **Project → Settings → Environment Variables** i pokaż sali, że zmienne dostępowe (np. `KV_REST_API_URL` i `KV_REST_API_TOKEN` lub `UPSTASH_REDIS_REST_URL` i `UPSTASH_REDIS_REST_TOKEN`) pojawiły się automatycznie — bez ręcznego kopiowania sekretów i bez prefiksu `VITE_` (zostają wyłącznie po stronie serwera).
4. **Redeploy:**
   - Wejdź w **Deployments** → przy ostatnim wdrożeniu kliknij **⋯ → Redeploy**.
   - Po zakończeniu wdrożenia odśwież stronę — sekcja głosowania automatycznie zaczyna działać, a `/api/votes` zwraca JSON z zerami.
5. **Głosowanie na żywo z sali:**
   - Wyświetl kod QR do strony, poproś salę o oddanie głosu z telefonów i zostaw rzutnik na sekcji `#glosowanie`.
   - Wyniki i paski procentowe odświeżają się automatycznie co **5 sekund**, a po głosowaniu przycisk blokuje się (`localStorage`) z etykietą **„Twój głos”**.
6. **Podgląd danych w Upstash:**
   - Otwórz konsolę **Upstash → Data Browser** i pokaż klucz hash **`votes`** z aktualnymi licznikami głosów.
7. **Podgląd logów serverless na Vercelu:**
   - Otwórz w panelu Vercela zakładkę **Logs** (lub **Observability → Logs**) i pokaż na żywo wywołania `POST /api/votes` wraz z wpisami `[api/votes] Oddano głos na kawę: ...`.

### Alternatywa ręczna (bez Vercel Storage)

Jeśli nie łączysz bazy przez zakładkę Storage:

1. Na [upstash.com](https://upstash.com) skopiuj **REST URL** i **REST Token** swojej bazy Redis.
2. W panelu Vercela wejdź w **Settings → Environment Variables** i dodaj ręcznie:
   - `UPSTASH_REDIS_REST_URL` (lub `KV_REST_API_URL`)
   - `UPSTASH_REDIS_REST_TOKEN` (lub `KV_REST_API_TOKEN`)
     dla środowisk **Production** i **Preview**.
3. Zrób **Redeploy** w zakładce **Deployments**.
