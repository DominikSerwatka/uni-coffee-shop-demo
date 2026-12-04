import { Link } from 'react-router-dom';
import { ArrowRight, Coffee } from 'lucide-react';
import { cafeInfo } from '../data/cafe.js';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-coffee-950 via-coffee-900 to-coffee-800 text-cream-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-caramel-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-coffee-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-coffee-700 bg-coffee-900/70 px-3.5 py-1 text-xs font-medium text-coffee-200">
            <Coffee className="h-3.5 w-3.5 text-caramel-400" aria-hidden="true" />
            <span>Tuż obok kampusu · Dla studentów i wykładowców</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-cream-50 sm:text-5xl">
            {cafeInfo.name}
          </h1>

          <p className="mt-4 text-xl font-medium text-coffee-200 sm:text-2xl">{cafeInfo.slogan}</p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-coffee-300">
            {cafeInfo.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-xl bg-cream-100 px-6 py-3 text-sm font-semibold text-coffee-900 shadow-sm transition-colors hover:bg-cream-200"
            >
              <span>Zobacz menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#godziny"
              className="inline-flex items-center rounded-xl border border-coffee-700 px-5 py-3 text-sm font-medium text-coffee-200 transition-colors hover:border-coffee-500 hover:text-cream-50"
            >
              Godziny otwarcia
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
