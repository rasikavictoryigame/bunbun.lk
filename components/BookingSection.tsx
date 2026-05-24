export default function BookingSection() {
  return (
    <section id="booking" className="px-4 py-12">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        <div className="rounded-[30px] bg-white p-8 shadow-xl">
          <h2 className="text-4xl font-black text-[#E50914]">
            Book A Table
          </h2>

          <div className="mt-6 grid gap-4">
            <input
              placeholder="Name"
              className="rounded-2xl border p-4"
            />

            <input
              placeholder="Phone"
              className="rounded-2xl border p-4"
            />

            <select className="rounded-2xl border p-4">
              <option>Colombo</option>
              <option>Kandy</option>
            </select>

            <button className="rounded-2xl bg-[#E50914] p-4 font-bold text-white">
              Book Now
            </button>
          </div>
        </div>

        <div className="rounded-[30px] bg-[#1C1A17] p-8 text-white">
          <h2 className="text-4xl font-black">
            Our Branches
          </h2>

          <div className="mt-6 space-y-5">
            <div>
              <h3 className="font-bold text-yellow-400">
                Colombo
              </h3>

              <p>Main Street, Colombo</p>
            </div>

            <div>
              <h3 className="font-bold text-yellow-400">
                Kandy
              </h3>

              <p>Lake Road, Kandy</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}