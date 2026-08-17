import { Star } from "lucide-react";

const reviews = [
  {
    name: "Ayesha Khan",
    image: "/images/customer1.jpg",
    review:
      "Absolutely amazing! The Butter Chicken was rich, creamy and full of flavour. The ambience felt luxurious.",
  },
  {
    name: "Rahul Sharma",
    image: "/images/customer2.jpg",
    review:
      "The sushi was incredibly fresh and beautifully presented. Definitely one of the best restaurants I've visited.",
  },
  {
    name: "Emily Wilson",
    image: "/images/customer3.jpg",
    review:
      "Fantastic service, elegant atmosphere and delicious desserts. I highly recommend the Cheesecake!",
  },
];

function ReviewsSection() {
  return (
    <section className="py-24 bg-[#F5EFE6]">

      <div className="max-w-7xl mx-auto px-6">

        <p className="uppercase tracking-[6px] text-center text-[#C9A227] font-semibold">
          Testimonials
        </p>

        <h2
          className="text-5xl md:text-6xl font-bold text-center text-[#1B2431] mt-4"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          What Our Guests Say
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {reviews.map((review, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-3 transition duration-500"
            >

              <div className="flex justify-center">

                <img
                  src={review.image}
                  alt={review.name}
                  className="w-24 h-24 rounded-full object-cover border-4 border-[#C9A227]"
                />

              </div>

              <div className="flex justify-center mt-6">

                {[1,2,3,4,5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    className="fill-[#C9A227] text-[#C9A227]"
                  />
                ))}

              </div>

              <p className="text-gray-600 leading-8 text-center mt-6 italic">
                "{review.review}"
              </p>

              <h3
                className="text-2xl font-bold text-center mt-8 text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                {review.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default ReviewsSection;