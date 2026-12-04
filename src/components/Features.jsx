import { Coffee, GraduationCap, MapPin, Wifi } from 'lucide-react';
import { features } from '../data/cafe.js';

const iconMap = {
  mapPin: MapPin,
  graduationCap: GraduationCap,
  wifi: Wifi,
  coffee: Coffee,
};

export default function Features() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-16">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-caramel-600">
          Dlaczego my
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold text-coffee-950 sm:text-3xl">
          Stworzona z myślą o dniu na uczelni
        </h2>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {features.map((feature) => {
          const IconComponent = iconMap[feature.icon] ?? Coffee;
          return (
            <article
              key={feature.id}
              className="rounded-2xl border border-coffee-100 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cream-100 text-caramel-600">
                <IconComponent className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-coffee-950">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-coffee-700">{feature.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
