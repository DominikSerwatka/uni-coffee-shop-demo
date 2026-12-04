import { Clock } from 'lucide-react';
import { cafeInfo, openingHours } from '../data/cafe.js';

export default function OpeningHours() {
  return (
    <section id="godziny" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-caramel-600">
            Zapraszamy
          </p>
          <h2 className="mt-2 font-serif text-2xl font-bold text-coffee-950 sm:text-3xl">
            Godziny otwarcia
          </h2>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-coffee-100 bg-white shadow-sm">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-coffee-100 bg-cream-100/80 text-xs font-semibold uppercase tracking-wider text-coffee-700">
                <th scope="col" className="px-6 py-3.5">
                  Dni
                </th>
                <th scope="col" className="px-6 py-3.5 text-right">
                  Godziny
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-coffee-100 text-sm sm:text-base">
              {openingHours.map((row) => {
                const isClosed = row.hours.toLowerCase().includes('zamknięte');
                return (
                  <tr key={row.id}>
                    <td className="px-6 py-4 font-medium text-coffee-900">{row.days}</td>
                    <td
                      className={`px-6 py-4 text-right font-semibold ${
                        isClosed ? 'text-red-700' : 'text-coffee-700'
                      }`}
                    >
                      {row.hours}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {cafeInfo.hoursNote && (
            <div className="flex items-center gap-2.5 border-t border-coffee-100 bg-cream-50 px-6 py-3.5 text-xs text-coffee-700 sm:text-sm">
              <Clock className="h-4 w-4 shrink-0 text-caramel-600" aria-hidden="true" />
              <span>{cafeInfo.hoursNote}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
