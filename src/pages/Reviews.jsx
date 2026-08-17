import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Star } from "lucide-react";

function Reviews() {
  const reviews = [
    {
      name: "Ayesha Khan",
      review:
        "Absolutely loved the Butter Chicken! The ambience was beautiful and the staff were very friendly.",
    },
    {
      name: "Rahul Sharma",
      review:
        "One of the best restaurants in the city. The sushi and pizza were incredibly fresh and delicious.",
    },
    {
      name: "Sarah Ahmed",
      review:
        "Wonderful atmosphere, quick service, and amazing desserts. Highly recommended!",
    },
    {
      name: "David Lee",
      review:
        "A perfect place for family dinners. The variety of cuisines is impressive.",
    },
    {
      name: "Fatima Noor",
      review:
        "The restaurant has such a relaxing atmosphere. Every dish we ordered was delicious.",
    },
    {
      name: "Mohammed Ali",
      review:
        "Excellent hospitality and beautiful interiors. I'll definitely visit again.",
    },
  ];

  return (
    <>
      <Navbar />

      <section className="bg-[#1B2431] py-24">
        <div className="max-w-7xl mx-auto px-6">

          <p className="uppercase tracking-[6px] text-[#C9A227] text-center font-semibold">
            Testimonials
          </p>

          <h1
            className="text-5xl md:text-6xl font-bold text-white text-center mt-4"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            What Our Guests Say
          </h1>

          <p className="text-gray-300 text-center mt-6 text-lg max-w-3xl mx-auto">
            Every visit is crafted to deliver exceptional food, elegant ambience,
            and unforgettable memories. Here's what our guests have to say.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">

            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-xl hover:-translate-y-3 hover:shadow-2xl transition duration-500"
              >

                <div className="flex mb-5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={20}
                      className="fill-[#C9A227] text-[#C9A227]"
                    />
                  ))}
                </div>

                <p className="text-gray-600 leading-8 italic">
                  "{review.review}"
                </p>

                <div className="mt-8 border-t pt-5">
                  <h2
                    className="text-2xl font-bold text-[#1B2431]"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    {review.name}
                  </h2>

                  <p className="text-[#C9A227] mt-1">
                    Happy Customer
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
}

export default Reviews;