import { GraduationCap } from 'lucide-react';
import MenuCategory from '../components/MenuCategory.jsx';
import { cafeInfo, menuCategories } from '../data/cafe.js';

export default function MenuPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-caramel-600">
          {cafeInfo.name}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-coffee-950 sm:text-4xl">
          Nasze menu
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-coffee-700 sm:text-base">
          Wszystko przygotowujemy na bieżąco. Mleko roślinne (owsiane lub sojowe) do każdej kawy i
          matchy bez dodatkowych opłat.
        </p>

        <nav
          aria-label="Kategorie menu"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {menuCategories.map((category) => (
            <a
              key={category.id}
              href={`#${category.id}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-coffee-200 bg-white px-4 py-1.5 text-sm font-medium text-coffee-800 shadow-sm transition-colors hover:border-caramel-400 hover:bg-cream-100"
            >
              <span aria-hidden="true">{category.emoji}</span>
              <span>{category.name}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className="mt-12 space-y-12">
        {menuCategories.map((category) => (
          <MenuCategory key={category.id} category={category} />
        ))}
      </div>

      <div className="mt-12 flex items-center gap-3 rounded-2xl border border-coffee-200 bg-cream-100 p-5 text-sm text-coffee-800">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-caramel-600 shadow-sm">
          <GraduationCap className="h-5 w-5" aria-hidden="true" />
        </span>
        <p>
          <strong className="font-semibold text-coffee-950">Zniżka studencka 100%:</strong>{' '}
          {cafeInfo.hoursNote}
        </p>
      </div>
    </div>
  );
}
