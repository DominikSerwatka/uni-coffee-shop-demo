import { useCallback, useEffect, useState } from 'react';
import { AlertCircle, Check, Database, Loader2, RefreshCw, Vote } from 'lucide-react';
import { voteCoffees } from '../data/cafe.js';

const STORAGE_KEY = 'coffee-vote-choice';
const REFRESH_INTERVAL_MS = 5000;

function readSavedVote() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return voteCoffees.some((coffee) => coffee.id === saved) ? saved : null;
  } catch {
    return null;
  }
}

function saveVote(coffeeId) {
  try {
    window.localStorage.setItem(STORAGE_KEY, coffeeId);
  } catch {
    // Ignoruj brak dostępu do localStorage (np. tryb prywatny)
  }
}

function formatVotesLabel(count) {
  if (count === 1) return '1 głos';
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${count} głosy`;
  }
  return `${count} głosów`;
}

export default function CoffeeVote() {
  const [votes, setVotes] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'ready' | 'unavailable' | 'error'
  const [votedCoffee, setVotedCoffee] = useState(() => readSavedVote());
  const [submittingId, setSubmittingId] = useState(null);
  const [submitError, setSubmitError] = useState(null);

  const fetchVotes = useCallback(async ({ isInitial = false } = {}) => {
    try {
      const response = await fetch('/api/votes', { cache: 'no-store' });

      if (response.status === 503) {
        setStatus('unavailable');
        setVotes(null);
        return;
      }

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error('Niepoprawna odpowiedź serwera');
      }

      const data = await response.json();
      setVotes(data);
      setStatus('ready');
    } catch {
      if (isInitial) {
        setStatus('error');
      } else {
        setStatus((prev) => (prev === 'ready' ? 'ready' : 'error'));
      }
    }
  }, []);

  useEffect(() => {
    fetchVotes({ isInitial: true });

    const intervalId = window.setInterval(() => {
      fetchVotes();
    }, REFRESH_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [fetchVotes]);

  async function handleVote(coffeeId) {
    if (votedCoffee || submittingId) return;

    setSubmittingId(coffeeId);
    setSubmitError(null);

    try {
      const response = await fetch('/api/votes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ coffee: coffeeId }),
      });

      if (response.status === 503) {
        setStatus('unavailable');
        setVotes(null);
        return;
      }

      const contentType = response.headers.get('content-type') || '';
      if (!response.ok || !contentType.includes('application/json')) {
        throw new Error('Błąd zapisu głosu');
      }

      const updatedVotes = await response.json();
      setVotes(updatedVotes);
      setStatus('ready');
      setVotedCoffee(coffeeId);
      saveVote(coffeeId);
    } catch {
      setSubmitError('Nie udało się zapisać głosu. Spróbuj ponownie za chwilę.');
    } finally {
      setSubmittingId(null);
    }
  }

  const totalVotes = votes
    ? voteCoffees.reduce((sum, coffee) => sum + (Number(votes[coffee.id]) || 0), 0)
    : 0;

  return (
    <section
      id="glosowanie"
      className="scroll-mt-20 border-b border-coffee-100 bg-cream-50 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-caramel-600">
            Głosowanie na żywo
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-coffee-950 sm:text-3xl">
            Głosuj na kawę dnia
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-coffee-700 sm:text-base">
            Wybierz swojego faworyta — kawa z największą liczbą głosów trafi jutro na tablicę dnia w
            promocyjnej cenie.
          </p>
        </div>

        <div className="mx-auto mt-8 max-w-3xl">
          {status === 'loading' && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-coffee-100 bg-white p-10 text-center shadow-sm">
              <Loader2 className="h-6 w-6 animate-spin text-caramel-600" aria-hidden="true" />
              <p className="text-sm font-medium text-coffee-700">Ładowanie wyników głosowania…</p>
            </div>
          )}

          {status === 'unavailable' && (
            <div
              role="status"
              className="flex flex-col items-center gap-3 rounded-2xl border border-coffee-200 bg-cream-100/80 p-8 text-center shadow-sm sm:p-10"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-caramel-600 shadow-sm">
                <Database className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="font-serif text-lg font-bold text-coffee-950">
                Głosowanie chwilowo niedostępne – baza danych nie jest jeszcze podłączona
              </h3>
              <p className="max-w-md text-sm leading-relaxed text-coffee-700">
                Po podłączeniu bazy Upstash Redis i ponownym wdrożeniu (Redeploy) w tym miejscu
                automatycznie pojawią się przyciski do głosowania i wyniki na żywo.
              </p>
            </div>
          )}

          {status === 'error' && (
            <div
              role="alert"
              className="flex flex-col items-center gap-3 rounded-2xl border border-coffee-200 bg-white p-8 text-center shadow-sm"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-100 text-coffee-700">
                <AlertCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-medium text-coffee-900">Nie udało się pobrać wyników</p>
              <button
                type="button"
                onClick={() => {
                  setStatus('loading');
                  fetchVotes({ isInitial: true });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-coffee-200 bg-cream-50 px-4 py-2 text-sm font-medium text-coffee-800 transition-colors hover:bg-cream-100"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Spróbuj ponownie</span>
              </button>
            </div>
          )}

          {status === 'ready' && votes && (
            <>
              {submitError && (
                <div
                  role="alert"
                  className="mb-4 flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="space-y-3.5">
                {voteCoffees.map((coffee) => {
                  const count = Number(votes[coffee.id]) || 0;
                  const percent = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
                  const isUserChoice = votedCoffee === coffee.id;
                  const isSubmittingThis = submittingId === coffee.id;

                  return (
                    <article
                      key={coffee.id}
                      className={`rounded-2xl border p-4 shadow-sm transition-colors sm:p-5 ${
                        isUserChoice
                          ? 'border-caramel-400 bg-cream-100/70 ring-1 ring-caramel-400/60'
                          : 'border-coffee-100 bg-white'
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-start gap-3">
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cream-100 text-xl"
                            role="img"
                            aria-hidden="true"
                          >
                            {coffee.emoji}
                          </span>
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-serif text-base font-bold text-coffee-950 sm:text-lg">
                                {coffee.name}
                              </h3>
                              {isUserChoice && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-caramel-500 px-2.5 py-0.5 text-xs font-semibold text-white">
                                  <Check className="h-3 w-3" aria-hidden="true" />
                                  Twój głos
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-xs text-coffee-600 sm:text-sm">
                              {coffee.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:shrink-0 sm:justify-end">
                          <div className="text-left sm:text-right">
                            <p className="text-sm font-bold text-coffee-950">
                              {formatVotesLabel(count)}
                            </p>
                            <p className="text-xs font-medium text-coffee-600">{percent}%</p>
                          </div>

                          <button
                            type="button"
                            disabled={Boolean(votedCoffee) || Boolean(submittingId)}
                            onClick={() => handleVote(coffee.id)}
                            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                              isUserChoice
                                ? 'cursor-default bg-caramel-500 text-white'
                                : votedCoffee
                                  ? 'cursor-not-allowed bg-coffee-100 text-coffee-400'
                                  : 'bg-coffee-900 text-cream-50 hover:bg-coffee-800 disabled:cursor-wait disabled:opacity-70'
                            }`}
                          >
                            {isSubmittingThis ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                                <span>Zapisuję…</span>
                              </>
                            ) : isUserChoice ? (
                              <>
                                <Check className="h-4 w-4" aria-hidden="true" />
                                <span>Zagłosowano</span>
                              </>
                            ) : (
                              <>
                                <Vote className="h-4 w-4" aria-hidden="true" />
                                <span>Głosuj</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-coffee-100">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            isUserChoice ? 'bg-caramel-500' : 'bg-coffee-700'
                          }`}
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-coffee-600">
                <span>Łącznie oddano: {formatVotesLabel(totalVotes)}</span>
                <span>Wyniki odświeżają się automatycznie co 5 s</span>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
