import { Link } from "react-router-dom";

const dishes = [
  {
    name: "Butter Chicken",
    image: "/images/butter-chicken.jpg",
    price: "₹229",
    category: "Indian",
  },
  {
    name: "Sushi",
    image: "/images/sushi.jpg",
    price: "₹249",
    category: "Japanese",
  },
  {
    name: "Chicken Pizza",
    image: "/images/pizza.jpg",
    price: "₹199",
    category: "Italian",
  },
  {
    name: "Alfredo Pasta",
    image: "/images/alfredo-pasta.jpg",
    price: "₹249",
    category: "Italian",
  },
  {
    name: "Bibimbap",
    image: "/images/bibimbap.jpg",
    price: "₹299",
    category: "Korean",
  },
  {
    name: "Gelato",
    image: "/images/gelato.jpg",
    price: "₹169",
    category: "Dessert",
  },
];

function FeaturedDishes() {
  return (
    <section className="py-24 bg-[#F8F5F0]">

      <div className="max-w-7xl mx-auto px-6">

        <p className="uppercase tracking-[6px] text-[#C9A227] text-center font-semibold">
          Signature Collection
        </p>

        <h2
          className="text-5xl md:text-6xl font-bold text-center text-[#1B2431] mt-4"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Featured Dishes
        </h2>

        <p className="text-center text-gray-600 text-lg mt-6 max-w-3xl mx-auto">
          Discover our chef's handpicked specialties prepared with premium
          ingredients and authentic flavours.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">

          {dishes.map((dish, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-500"
            >

              <div className="overflow-hidden">

                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-72 object-cover hover:scale-105 transition duration-700"
                />

              </div>

              <div className="p-6">

                <span className="inline-block bg-[#C9A227]/10 text-[#C9A227] px-4 py-1 rounded-full text-sm font-medium">
                  {dish.category}
                </span>

                <h3
                  className="text-3xl font-bold text-[#1B2431] mt-4"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {dish.name}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  Freshly prepared using premium ingredients to deliver an unforgettable fine dining experience.
                </p>

                <div className="flex justify-between items-center mt-8">

                  <span className="text-3xl font-bold text-[#C9A227]">
                    {dish.price}
                  </span>

                  <Link
                    to="/menu"
                    className="bg-[#111827] text-white px-6 py-3 rounded-full hover:bg-[#C9A227] transition duration-300"
                  >
                    View Menu
                  </Link>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedDishes;