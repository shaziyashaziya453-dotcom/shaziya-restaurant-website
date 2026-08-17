import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const galleryImages = [
  "/images/biryani.jpg",
  "/images/butter-chicken.jpg",
  "/images/pizza.jpg",
  "/images/sushi.jpg",
  "/images/bibimbap.jpg",
  "/images/shrimps.jpg",
  "/images/gelato.jpg",
  "/images/grilled-fish.jpg",
];

function Gallery() {
  return (
    <>
      <Navbar />

      <section className="bg-[#F8F5F0] py-20 min-h-screen">

        <div className="max-w-7xl mx-auto px-6">

          <p className="uppercase tracking-[6px] text-[#C9A227] text-center font-semibold">
            Moments of Taste
          </p>

          <h1
            className="text-6xl md:text-7xl font-bold text-center text-[#1B2431] mt-4"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Our Gallery
          </h1>

          <p className="text-center text-gray-600 text-lg max-w-3xl mx-auto mt-6">
            Explore our beautifully crafted dishes and elegant dining experience.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

            {galleryImages.map((image, index) => (

              <div
                key={index}
                className="overflow-hidden rounded-3xl shadow-xl group"
              >

                <img
                  src={image}
                  alt="Gallery"
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

            ))}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Gallery;