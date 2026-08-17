import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";

function About() {
  return (
    <>
      <Navbar />

      {/* ================= HERO / ABOUT INTRO ================= */}

      <section className="bg-[#F8F5F0] py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Restaurant Image */}

            <div className="relative">

              <img
                src="/images/restaurant.jpg"
                alt="Shaziya Restaurant"
                className="rounded-3xl shadow-2xl w-full h-[650px] object-cover"
              />

              {/* Gold Badge */}

              <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md px-8 py-5 rounded-2xl shadow-xl">

                <p className="text-[#C9A227] uppercase tracking-[4px] text-sm font-semibold">
                  Since Our Beginning
                </p>

                <h3
                  className="text-2xl font-bold text-[#1B2431] mt-1"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  A Passion for Great Food
                </h3>

              </div>

            </div>


            {/* Restaurant Content */}

            <div>

              <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
                About Us
              </p>

              <h1
                className="text-5xl md:text-6xl font-bold text-[#1B2431] mt-5 leading-tight"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Welcome to
                <span className="block text-[#C9A227]">
                  Shaziya Restaurant
                </span>
              </h1>

              <p className="text-gray-600 text-lg leading-9 mt-8">

                At Shaziya Restaurant, we believe food is more than a meal—
                it's an experience. Our chefs combine authentic recipes,
                premium ingredients, and elegant presentation to create
                unforgettable dishes from around the world.

              </p>

              <p className="text-gray-600 text-lg leading-9 mt-6">

                From Indian classics to Japanese sushi, Korean delicacies,
                Italian favourites, Chinese specialties and fresh seafood,
                every plate is prepared with passion and served with warmth.

              </p>

              <p className="text-gray-600 text-lg leading-9 mt-6">

                Our goal is to bring different culinary traditions together
                under one roof while creating a warm, elegant and memorable
                dining experience for every guest.

              </p>

              <Link
                to="/menu"
                className="inline-block mt-8 bg-[#C9A227] hover:bg-[#b88d12] text-white px-9 py-4 rounded-full font-semibold transition duration-300 shadow-lg"
              >
                Explore Our Menu
              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* ================= RESTAURANT STATS ================= */}

      <section className="bg-[#1B2431] py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">

            <div>
              <h2 className="text-5xl font-bold text-[#C9A227]">
                15+
              </h2>

              <p className="text-gray-300 mt-3">
                Years Experience
              </p>
            </div>


            <div>
              <h2 className="text-5xl font-bold text-[#C9A227]">
                10K+
              </h2>

              <p className="text-gray-300 mt-3">
                Happy Customers
              </p>
            </div>


            <div>
              <h2 className="text-5xl font-bold text-[#C9A227]">
                75+
              </h2>

              <p className="text-gray-300 mt-3">
                Signature Dishes
              </p>
            </div>


            <div>
              <h2 className="text-5xl font-bold text-[#C9A227]">
                4.9★
              </h2>

              <p className="text-gray-300 mt-3">
                Customer Rating
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* ================= FOUNDER SECTION ================= */}

      <section className="bg-white py-24">

        <div className="max-w-7xl mx-auto px-6">

          <div className="grid lg:grid-cols-2 gap-16 items-center">


            {/* Founder Photo */}

            <div className="relative">

              <div className="absolute -inset-4 border-2 border-[#C9A227] rounded-3xl"></div>

              <img
                src="/images/founder.jpg"
                alt="Founder of Shaziya Restaurant"
                className="relative rounded-3xl shadow-2xl w-full h-[600px] object-cover"
              />

            </div>


            {/* Founder Information */}

            <div>

              <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
                Meet the Founder
              </p>

              <h2
                className="text-5xl md:text-6xl font-bold text-[#1B2431] mt-5"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                The Vision Behind
                <span className="block text-[#C9A227]">
                  Shaziya Restaurant
                </span>
              </h2>

              <h3 className="text-2xl font-semibold text-[#1B2431] mt-8">
                Founder & Visionary
              </h3>

              <p className="text-gray-600 text-lg leading-9 mt-6">

                Shaziya Restaurant was founded with a simple vision —
                to create a place where exceptional food, beautiful
                presentation and genuine hospitality come together.

              </p>

              <p className="text-gray-600 text-lg leading-9 mt-6">

                As the founder, my passion is to create a dining experience
                where every guest feels welcomed and every dish tells a
                story. I wanted Shaziya Restaurant to be more than just a
                restaurant — a place where people can celebrate, connect
                and create unforgettable memories.

              </p>

              <p className="text-gray-600 text-lg leading-9 mt-6">

                Every detail, from the ingredients we choose to the way
                our dishes are presented, reflects our commitment to quality,
                creativity and hospitality.

              </p>

              {/* Founder Quote */}

              <div className="border-l-4 border-[#C9A227] pl-6 mt-8">

                <p
                  className="text-2xl italic text-[#1B2431]"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  "Great food brings people together, and every memorable
                  meal begins with passion."
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= OUR CUISINES ================= */}

      <section className="bg-[#F8F5F0] py-24">

        <div className="max-w-7xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
            Our Culinary World
          </p>

          <h2
            className="text-5xl md:text-6xl font-bold text-[#1B2431] mt-5"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Flavours From Around The World
          </h2>

          <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-6 leading-8">

            Our menu brings together beloved flavours from different
            culinary traditions, prepared with carefully selected
            ingredients and our own creative touch.

          </p>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Indian
              </h3>

              <p className="text-gray-500 mt-3">
                Authentic spices, traditional recipes and rich flavours.
              </p>

            </div>


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Japanese
              </h3>

              <p className="text-gray-500 mt-3">
                Elegant sushi, sashimi and Japanese favourites.
              </p>

            </div>


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Korean
              </h3>

              <p className="text-gray-500 mt-3">
                Bold flavours and traditional Korean delicacies.
              </p>

            </div>


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Italian
              </h3>

              <p className="text-gray-500 mt-3">
                Handmade pasta, pizza and classic Italian flavours.
              </p>

            </div>


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Chinese
              </h3>

              <p className="text-gray-500 mt-3">
                Classic Chinese dishes prepared with fresh ingredients.
              </p>

            </div>


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Seafood
              </h3>

              <p className="text-gray-500 mt-3">
                Fresh seafood prepared with flavour and creativity.
              </p>

            </div>


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Continental
              </h3>

              <p className="text-gray-500 mt-3">
                Modern continental favourites with elegant presentation.
              </p>

            </div>


            <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition">

              <h3
                className="text-2xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Korean & More
              </h3>

              <p className="text-gray-500 mt-3">
                Discover exciting flavours and dishes from around the world.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* ================= OUR PROMISE ================= */}

      <section className="bg-[#1B2431] py-24">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
            Our Promise
          </p>

          <h2
            className="text-5xl md:text-6xl font-bold text-white mt-5"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            More Than Just A Restaurant
          </h2>

          <p className="text-gray-300 text-lg leading-9 mt-8">

            At Shaziya Restaurant, we are committed to creating memorable
            experiences through exceptional food, warm hospitality and
            attention to every detail. Whether you're joining us for a
            special celebration, a family dinner or a casual meal,
            we want every visit to feel special.

          </p>

          <Link
            to="/reservation"
            className="inline-block mt-10 bg-[#C9A227] hover:bg-[#b88d12] text-white px-10 py-4 rounded-full text-lg font-semibold transition duration-300"
          >
            Reserve Your Table
          </Link>

        </div>

      </section>


      <Footer />

    </>
  );
}

export default About;