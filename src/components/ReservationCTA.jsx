import { Link } from "react-router-dom";

function ReservationCTA() {
  return (
    <section
      className="relative h-[500px] flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/reservation.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/65"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">

        <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
          Reserve Your Table
        </p>

        <h2
          className="text-5xl md:text-6xl font-bold text-white mt-5"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Make Every Meal
          <br />
          A Celebration
        </h2>

        <p className="text-gray-200 text-lg leading-8 mt-8">
          Whether it's a romantic dinner, family gathering or business
          meeting, we promise an unforgettable dining experience.
        </p>

        <Link
          to="/reservation"
          className="inline-block mt-10 bg-[#C9A227] hover:bg-[#b88d12] text-white px-10 py-4 rounded-full text-lg font-semibold transition duration-300"
        >
          Book Your Table
        </Link>

      </div>
    </section>
  );
}

export default ReservationCTA;