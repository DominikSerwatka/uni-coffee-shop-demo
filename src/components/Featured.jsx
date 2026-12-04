import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { featuredItems } from '../data/cafe.js';

export default function Featured() {
  return (
    <section className="border-y border-coffee-100 bg-cream-100/70">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-caramel-600">
              Polecamy
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-coffee-950 sm:text-3xl">
              Ulubione wybory naszych gości
            </h2>
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-coffee-800 transition-colors hover:text-caramel-600"
          >
            <span>Zobacz pełne menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-coffee-100 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-full bg-cream-100 px-3 py-1 text-xs font-medium text-coffee-700">
                    {item.category}
                  </span>
                  <span className="text-2xl" role="img" aria-hidden="true">
                    {item.emoji}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-lg font-bold text-coffee-950">{item.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-coffee-700">{item.description}</p>
              </div>

              <div className="mt-5 border-t border-coffee-100 pt-4">
                <span className="text-lg font-bold text-caramel-600">{item.price} zł</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
