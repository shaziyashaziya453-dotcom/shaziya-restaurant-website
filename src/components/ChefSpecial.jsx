import { Link } from "react-router-dom";

function ChefSpecial() {
  return (
    <section
      className="relative h-[700px] flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/chef-special.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6">

        <p className="uppercase tracking-[8px] text-[#C9A227] font-semibold mb-5">
          Chef's Recommendation
        </p>

        <h2
          className="text-6xl md:text-7xl font-bold text-white"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Chef's Special
        </h2>

        <h3
          className="text-5xl text-[#C9A227] mt-5"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Truffle Alfredo Pasta
        </h3>

        <p className="text-gray-200 text-xl leading-9 mt-8">
          Handmade pasta tossed in a rich creamy parmesan sauce,
          infused with premium truffle oil and finished with fresh herbs.
          A masterpiece crafted by our executive chef.
        </p>

        <Link
          to="/menu"
          className="inline-block mt-12 bg-[#C9A227] hover:bg-[#b88d12] text-white px-10 py-4 rounded-full text-lg font-semibold transition duration-300"
        >
          Discover More
        </Link>

      </div>
    </section>
  );
}

export default ChefSpecial;