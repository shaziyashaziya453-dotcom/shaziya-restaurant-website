function FoodGallery() {
  const images = [
    "/images/butter-chicken.jpg",
    "/images/sushi.jpg",
    "/images/pizza.jpg",
    "/images/biryani.jpg",
    "/images/alfredo-pasta.jpg",
    "/images/gelato.jpg",
    "/images/bibimbap.jpg",
    "/images/grilled-fish.jpg",
  ];

  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center uppercase tracking-[6px] text-[#C9A227] font-semibold">
          Gallery
        </p>

        <h2
          className="text-5xl md:text-6xl text-center font-bold mt-4 text-[#1B2431]"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Our Delicious Creations
        </h2>

        <p className="text-center text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
          Every dish is crafted with passion and beautifully presented to create
          an unforgettable dining experience.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-16">

          {images.map((img, index) => (

            <div
              key={index}
              className="overflow-hidden rounded-3xl shadow-xl group"
            >

              <img
                src={img}
                alt="Food"
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FoodGallery;