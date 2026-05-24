const categories = [
  "🍔 Burgers",
  "🥖 Submarines",
  "🌭 Hotdogs",
  "🍟 Fries",
  "🥤 Shakes",
  "☕ Hot Drinks",
];

export default function Categories() {
  return (
    <section className="sticky top-[64px] z-40 bg-[#FAF6EE] px-4 py-4 shadow-md">
      <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto">
        {categories.map((cat) => (
          <button
            key={cat}
            className="whitespace-nowrap rounded-full bg-white px-5 py-3 font-bold shadow"
          >
            {cat}
          </button>
        ))}
      </div>
    </section>
  );
}