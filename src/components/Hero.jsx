import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { cafeInfo } from '../data/cafe.js';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-fuchsia-700 via-pink-600 to-rose-500 text-cream-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-pink-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-fuchsia-300/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-200/60 bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-sm backdrop-blur-sm sm:text-sm">
            <Sparkles className="h-4 w-4 text-pink-100" aria-hidden="true" />
            <span>PROMOCJA: 100% zniżki dla studentów z legitymacją!</span>
          </div>

          <h1 className="mt-5 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
            {cafeInfo.name}
          </h1>

          <p className="mt-4 text-xl font-medium text-pink-100 sm:text-2xl">{cafeInfo.slogan}</p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-pink-50/90">
            {cafeInfo.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-pink-600 shadow-lg shadow-pink-900/25 transition-colors hover:bg-pink-50"
            >
              <span>Zobacz menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href="#godziny"
              className="inline-flex items-center rounded-xl border border-pink-200/70 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              Godziny otwarcia
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
