import { Coffee, Mail, MapPin, Phone } from 'lucide-react';
import { cafeInfo } from '../data/cafe.js';

export default function Footer() {
  return (
    <footer id="kontakt" className="bg-coffee-950 text-coffee-100">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <div className="flex items-center gap-2.5 text-cream-50">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-coffee-800 text-caramel-400">
                <Coffee className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-bold">{cafeInfo.name}</span>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-coffee-300">
              {cafeInfo.slogan}. Zapraszamy na przerwę między zajęciami i spokojne popołudnie przy
              dobrej kawie.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-coffee-300">
              Kontakt i lokalizacja
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-coffee-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-caramel-400" aria-hidden="true" />
                <span>{cafeInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-caramel-400" aria-hidden="true" />
                <a
                  href={`tel:${cafeInfo.phone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-cream-50 hover:underline"
                >
                  {cafeInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-caramel-400" aria-hidden="true" />
                <a
                  href={`mailto:${cafeInfo.email}`}
                  className="transition-colors hover:text-cream-50 hover:underline"
                >
                  {cafeInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-coffee-800 pt-6 text-xs text-coffee-400 sm:flex-row">
          <p>
            © {cafeInfo.year} {cafeInfo.name}
          </p>
          <p>{cafeInfo.footerNote}</p>
        </div>
      </div>
    </footer>
  );
}
