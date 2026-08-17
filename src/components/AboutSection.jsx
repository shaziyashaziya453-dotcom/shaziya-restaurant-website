function AboutSection() {
  return (
    <section className="py-24 bg-[#F8F5F0]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <img
              src="/images/restaurant.jpg"
              alt="Restaurant"
              className="rounded-3xl shadow-2xl w-full h-[600px] object-cover"
            />

          </div>

          <div>

            <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
              Welcome
            </p>

            <h2
              className="text-5xl font-bold text-[#1B2431] mt-5"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Experience Fine Dining
            </h2>

            <p className="text-gray-600 leading-9 text-lg mt-8">

              Shaziya Restaurant brings together authentic Indian,
              Japanese, Korean, Italian, Chinese and Seafood cuisine
              in a luxurious atmosphere.

              Every dish is prepared with fresh ingredients,
              artistic presentation and unforgettable flavours.

            </p>

            <button className="mt-10 bg-[#1B2431] text-white px-8 py-4 rounded-full hover:bg-[#C9A227] transition">

              Discover Our Story

            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default AboutSection;