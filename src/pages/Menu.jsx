import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Star, Search } from "lucide-react";

function Menu() {
  const navigate = useNavigate();
  const menuItems = [
    {
      name: "Chicken Biryani",
      category: "Indian",
      price: "₹199",
      image: "/images/biryani.jpg",
      description:
        "Aromatic basmati rice cooked with juicy chicken and spices.",
    },
    {
      name: "Mandi",
      category: "Indian",
      price: "₹630",
      image: "/images/mandi.jpg",
      description:
        "A full plate mandi to eat with loved ones with big pieces and full rice.",
    },
    {
      name: "Butter Chicken",
      category: "Indian",
      price: "₹229",
      image: "/images/butter-chicken.jpg",
      description:
        "Creamy tomato gravy with tender chicken pieces.",
    },
    {
      name: "Kebab",
      category: "Indian",
      price: "₹200",
      image: "/images/kabab.jpg",
      description:
        "Nicely cooked chicken pieces grilled on skewers.",
    },
    {
      name: "Tandoori Chicken",
      category: "Indian",
      price: "₹299",
      image: "/images/tandoori-chicken.jpg",
      description:
        "Flavoured chicken pieces roasted in a traditional tandoor.",
    },
    {
      name: "Tiramisu",
      category: "Italian",
      price: "₹189",
      image: "/images/tiramisu.jpg",
      description:
        "Classic Italian coffee-flavoured dessert.",
    },
    {
      name: "Sushi",
      category: "Japanese",
      price: "₹249",
      image: "/images/sushi.jpg",
      description:
        "Fresh sushi rolls served with soy sauce and wasabi.",
    },
    {
      name: "Dim Sum",
      category: "Chinese",
      price: "₹149",
      image: "/images/dimsum.jpg",
      description:
        "Steamed dumplings filled with vegetables or chicken.",
    },
    {
      name: "Kimchi",
      category: "Korean",
      price: "₹99",
      image: "/images/kimchi.jpg",
      description:
        "Traditional Korean fermented cabbage with spicy seasoning.",
    },
    {
      name: "Tteokbokki",
      category: "Korean",
      price: "₹179",
      image: "/images/tteokbokki.jpg",
      description:
        "Soft rice cakes cooked in a sweet and spicy Korean sauce.",
    },
    {
      name: "Chicken Pizza",
      category: "Italian",
      price: "₹199",
      image: "/images/pizza.jpg",
      description:
        "Cheesy pizza topped with seasoned chicken and vegetables.",
    },
    {
      name: "Croissant",
      category: "Bakery",
      price: "₹79",
      image: "/images/croissant.jpg",
      description:
        "Freshly baked buttery and flaky French croissant.",
    },
    {
      name: "Garlic Butter Shrimps",
      category: "Seafood",
      price: "₹249",
      image: "/images/shrimps.jpg",
      description:
        "Juicy shrimp tossed in garlic butter and herbs.",
    },
    {
      name: "Alfredo Pasta",
      category: "Italian",
      price: "₹249",
      image: "/images/alfredo-pasta.jpg",
      description:
        "Creamy Alfredo pasta with parmesan cheese.",
    },
    {
      name: "Spaghetti",
      category: "Italian",
      price: "₹239",
      image: "/images/spaghetti.jpg",
      description:
        "Classic spaghetti served with rich tomato sauce.",
    },
    {
      name: "Sashimi",
      category: "Japanese",
      price: "₹399",
      image: "/images/sashimi.jpg",
      description:
        "Fresh premium sliced raw fish with soy sauce.",
    },
    {
      name: "Bibimbap",
      category: "Korean",
      price: "₹299",
      image: "/images/bibimbap.jpg",
      description:
        "Rice bowl topped with vegetables, egg and spicy sauce.",
    },
    {
      name: "Jjajangmyeon",
      category: "Korean",
      price: "₹269",
      image: "/images/jjajangmyeon.jpg",
      description:
        "Noodles served in rich black bean sauce.",
    },
        {
      name: "Kimbap",
      category: "Korean",
      price: "₹229",
      image: "/images/kimbap.jpg",
      description:
        "Seaweed rice rolls filled with vegetables.",
    },
    {
      name: "Scallion Pancakes",
      category: "Chinese",
      price: "₹199",
      image: "/images/scallion-pancakes.jpg",
      description:
        "Crispy Chinese pancakes with fresh scallions.",
    },
    {
      name: "Mapo Tofu",
      category: "Chinese",
      price: "₹249",
      image: "/images/mapo-tofu.jpg",
      description:
        "Soft tofu cooked in spicy Sichuan sauce.",
    },
    {
      name: "Risotto",
      category: "Italian",
      price: "₹289",
      image: "/images/risotto.jpg",
      description:
        "Creamy Italian rice cooked with herbs.",
    },
    {
      name: "Bruschetta",
      category: "Italian",
      price: "₹179",
      image: "/images/bruschetta.jpg",
      description:
        "Toasted bread topped with tomatoes and basil.",
    },
    {
      name: "Crab",
      category: "Seafood",
      price: "₹429",
      image: "/images/crab.jpg",
      description:
        "Fresh crab cooked with garlic butter.",
    },
    {
      name: "Grilled Fish",
      category: "Seafood",
      price: "₹349",
      image: "/images/grilled-fish.jpg",
      description:
        "Perfectly grilled fish seasoned with herbs.",
    },
    {
      name: "Gelato",
      category: "Desserts",
      price: "₹169",
      image: "/images/gelato.jpg",
      description:
        "Authentic Italian ice cream in assorted flavours.",
    },
    {
      name: "Churros",
      category: "Desserts",
      price: "₹159",
      image: "/images/churros.jpg",
      description:
        "Crispy cinnamon sugar churros served warm.",
    },
    {
      name: "Mochi",
      category: "Desserts",
      price: "₹189",
      image: "/images/mochi.jpg",
      description:
        "Soft Japanese rice cake with sweet filling.",
    },
    {
      name: "Cheesecake",
      category: "Desserts",
      price: "₹199",
      image: "/images/cheese-cake.jpg",
      description:
        "Rich and creamy baked cheesecake.",
    },
  ];

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredMenu = menuItems.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesCategory;
  });
  return (
  <>
    <Navbar />

    <section className="bg-[#F8F5F0] py-20 min-h-screen">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <p className="uppercase tracking-[6px] text-[#C9A227] text-center font-semibold">
          Signature Collection
        </p>

        <h1
          className="text-6xl md:text-7xl font-bold text-center text-[#1B2431] mt-4"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Our Menu
        </h1>

        <p className="text-center text-gray-600 mt-6 text-lg max-w-3xl mx-auto">
          Discover authentic Indian, Italian, Japanese, Korean,
          Chinese and Seafood dishes prepared with premium ingredients.
        </p>

        {/* Search */}

        <div className="flex flex-col md:flex-row justify-center gap-5 mt-14 mb-14">

          <div className="relative">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search delicious dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 bg-white border border-gray-200 rounded-2xl shadow-lg px-5 py-4 md:w-96 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
            />

          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="bg-white border border-gray-200 rounded-2xl shadow-lg px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
          >
            <option>All</option>
            <option>Indian</option>
            <option>Italian</option>
            <option>Japanese</option>
            <option>Korean</option>
            <option>Chinese</option>
            <option>Seafood</option>
            <option>Desserts</option>
            <option>Bakery</option>
          </select>

        </div>

        {/* Cards */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {filteredMenu.map((item, index) => (

            <div
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
            >

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-72 object-cover hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-7">

                <span className="inline-block bg-[#C9A227]/10 text-[#C9A227] px-4 py-1 rounded-full text-sm font-medium">
                  {item.category}
                </span>

                <h2
                  className="text-3xl font-bold text-[#1B2431] mt-4"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  {item.name}
                </h2>

                <div className="flex gap-1 mt-3">

                  {[1,2,3,4,5].map((star)=>(
                    <Star
                      key={star}
                      size={18}
                      className="fill-[#C9A227] text-[#C9A227]"
                    />
                  ))}

                </div>

                <p className="text-gray-600 mt-4 h-20 leading-7">
                  {item.description}
                </p>

                <div className="flex justify-between items-center mt-8">

                  <span className="text-3xl font-bold text-[#C9A227]">
                    {item.price}
                  </span>

                  <button
  onClick={() => navigate("/cart")}
  className="bg-[#1B2431] hover:bg-[#C9A227] text-white px-6 py-3 rounded-full transition duration-300"
>
  Order Now
</button>

                </div>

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

export default Menu;