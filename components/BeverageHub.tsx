export default function BeverageHub() {
  return (
    <section className="px-4 py-12">
      <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
        <div className="rounded-[30px] bg-[#4B5D2A] p-8 text-white">
          <h3 className="text-4xl font-black">
            Nescafe
          </h3>

          <p className="mt-3">
            Start your day right with premium coffee.
          </p>

          <p className="mt-5 text-3xl font-black text-yellow-400">
            Rs. 350
          </p>
        </div>

        <div className="rounded-[30px] bg-[#7B4A20] p-8 text-white">
          <h3 className="text-4xl font-black">
            Cardamom Chai
          </h3>

          <p className="mt-3">
            Aromatic authentic Sri Lankan chai.
          </p>

          <p className="mt-5 text-3xl font-black text-yellow-400">
            Rs. 250
          </p>
        </div>
      </div>
    </section>
  );
}