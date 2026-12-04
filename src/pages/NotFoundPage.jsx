import { Link } from 'react-router-dom';
import { ArrowLeft, Coffee } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-4 py-20 text-center sm:px-6 sm:py-28">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cream-100 text-caramel-600 shadow-sm">
        <Coffee className="h-8 w-8" aria-hidden="true" />
      </div>

      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-caramel-600">Błąd 404</p>
      <h1 className="mt-2 font-serif text-3xl font-bold text-coffee-950 sm:text-4xl">
        Nie znaleziono strony
      </h1>
      <p className="mt-3 text-base leading-relaxed text-coffee-700">
        Wygląda na to, że ta strona poszła na przerwę między wykładami. Sprawdź adres albo wróć na
        stronę główną.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-coffee-900 px-6 py-3 text-sm font-semibold text-cream-50 shadow-sm transition-colors hover:bg-coffee-800"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Wróć na stronę główną</span>
      </Link>
    </section>
  );
}
