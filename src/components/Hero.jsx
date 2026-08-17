import { Link } from "react-router-dom";

function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center"
      style={{
        backgroundImage: "url('/images/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/60 to-black/45"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">

        <div className="max-w-3xl">

          <p className="uppercase tracking-[8px] text-[#C9A227] text-lg font-semibold mb-5">
            Fine Dining Experience
          </p>

          <h1
            className="text-6xl md:text-8xl font-bold text-white leading-tight"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Taste Luxury
          </h1>

          <h2
            className="text-5xl md:text-7xl font-bold text-[#C9A227] mt-2"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            At Shaziya Restaurant
          </h2>

          <p className="text-gray-200 text-xl leading-9 mt-8">
            Bringing together authentic Indian, Korean, Japanese,
            Italian, Chinese, Seafood and Continental cuisine
            in one unforgettable destination.
          </p>

          <div className="flex flex-wrap gap-6 mt-12">

            <Link
              to="/menu"
              className="bg-[#C9A227] hover:bg-[#b88d12] hover:scale-105 text-white px-10 py-4 rounded-full font-semibold transition duration-300"
            >
              Explore Menu
            </Link>

            <Link
              to="/reservation"
              className="border-2 border-white hover:bg-white hover:text-black text-white px-10 py-4 rounded-full font-semibold transition duration-300"
            >
              Book Table
            </Link>

          </div>

        </div>

      </div>

      {/* Curved Bottom */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-24 fill-[#F8F5F0]"
          preserveAspectRatio="none"
        >
          <path d="M0,32L80,48C160,64,320,96,480,101.3C640,107,800,85,960,69.3C1120,53,1280,43,1360,37.3L1440,32L1440,160L0,160Z"></path>
        </svg>
      </div>

    </section>
  );
}

export default Hero;