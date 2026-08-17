import {
  ChefHat,
  UtensilsCrossed,
  Sparkles,
} from "lucide-react";

function WhyChooseUs() {
  return (
    <section className="bg-[#F8F5F0] py-24">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Image */}

          <div className="overflow-hidden rounded-3xl shadow-2xl">

            <img
              src="/images/restaurant.jpg"
              alt="Restaurant"
              className="w-full h-[650px] object-cover hover:scale-105 transition duration-700"
            />

          </div>

          {/* Right Content */}

          <div>

            <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
              Why Choose Us
            </p>

            <h2
              className="text-5xl md:text-6xl font-bold text-[#1B2431] mt-4"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              A Fine Dining Experience Like No Other
            </h2>

            <p className="text-gray-600 mt-8 text-lg leading-9">
              At Shaziya Restaurant we combine authentic flavours,
              premium ingredients, elegant interiors and exceptional
              hospitality to create unforgettable moments.
            </p>

            <div className="space-y-8 mt-12">

              <div className="flex gap-6">

                <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 flex items-center justify-center text-[#C9A227]">
                  <ChefHat size={32} />
                </div>

                <div>

                  <h3 className="text-2xl font-bold text-[#1B2431]">
                    World Class Chefs
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Expert chefs preparing every meal with passion and authenticity.
                  </p>

                </div>

              </div>

              <div className="flex gap-6">

                <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 flex items-center justify-center text-[#C9A227]">
                  <UtensilsCrossed size={32} />
                </div>

                <div>

                  <h3 className="text-2xl font-bold text-[#1B2431]">
                    International Cuisine
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Indian, Japanese, Korean, Italian, Chinese and Seafood specialties.
                  </p>

                </div>

              </div>

              <div className="flex gap-6">

                <div className="w-16 h-16 rounded-full bg-[#C9A227]/10 flex items-center justify-center text-[#C9A227]">
                  <Sparkles size={32} />
                </div>

                <div>

                  <h3 className="text-2xl font-bold text-[#1B2431]">
                    Luxury Ambience
                  </h3>

                  <p className="text-gray-600 mt-2">
                    Beautiful interiors designed for family dinners,
                    celebrations and unforgettable evenings.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;