export default function Hero() {
  return (
    <section className="bg-[#FAF6EE] px-4 py-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
        <div>
          <p className="mb-4 text-lg font-bold italic text-[#E50914]">
            The All-Day Diner
          </p>

          <h1 className="text-5xl font-black leading-none text-[#E50914] md:text-7xl">
            HOME COMFORT ON A BUN.
          </h1>

          <p className="mt-6 max-w-xl text-lg text-black/70">
            Fresh buns, bold flavors and premium comfort food.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="rounded-full bg-yellow-400 px-6 py-4 font-bold text-black">
              View Menu
            </button>

            <button className="rounded-full border-2 border-[#E50914] px-6 py-4 font-bold text-[#E50914]">
              Call To Order
            </button>
          </div>
        </div>

        <div className="relative mx-auto">
          <div className="overflow-hidden rounded-full border-[12px] border-[#E50914]">
            <img
              src="/images/hero-food.jpg"
              className="h-[500px] w-[500px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}