import { menuItems } from "@/data/menu";

export default function MenuGrid() {
  return (
    <section id="menu" className="px-4 py-12">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-10 text-center text-4xl font-black text-[#E50914]">
          Popular Picks
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-[30px] bg-white shadow-xl"
            >
              <div className="relative">
                <img
                  src={item.image}
                  className="h-64 w-full object-cover"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#E50914] px-4 py-2 text-sm font-bold text-white">
                  {item.badge}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-black">
                  {item.title}
                </h3>

                <p className="mt-2 text-black/60">
                  {item.desc}
                </p>

                <div className="mt-5 flex items-center justify-between">
                  <span className="text-2xl font-black text-yellow-500">
                    {item.price}
                  </span>

                  <button className="rounded-full bg-[#E50914] px-5 py-3 font-bold text-white">
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}