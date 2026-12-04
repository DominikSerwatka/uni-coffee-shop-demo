export default function MenuCategory({ category }) {
  return (
    <section id={category.id} className="scroll-mt-24">
      <div className="flex items-center gap-3 border-b border-coffee-200 pb-3">
        <span className="text-2xl" role="img" aria-hidden="true">
          {category.emoji}
        </span>
        <div>
          <h2 className="font-serif text-2xl font-bold text-coffee-950">{category.name}</h2>
          {category.subtitle && (
            <p className="mt-0.5 text-sm text-coffee-600">{category.subtitle}</p>
          )}
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {category.items.map((item) => (
          <article
            key={item.id}
            className="flex items-start justify-between gap-4 rounded-2xl border border-coffee-100 bg-white p-5 shadow-sm"
          >
            <div>
              <h3 className="font-semibold text-coffee-950">{item.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-coffee-700">{item.description}</p>
            </div>
            <span className="shrink-0 rounded-lg bg-cream-100 px-3 py-1 text-sm font-bold text-caramel-600">
              {item.price} zł
            </span>
          </article>
        ))}
      </div>
    </section>
  );
}
