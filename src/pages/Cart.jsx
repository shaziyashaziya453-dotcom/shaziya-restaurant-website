import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <section className="bg-[#F8F5F0] min-h-screen py-20">

        <div className="max-w-6xl mx-auto px-6">

          <p className="uppercase tracking-[6px] text-[#C9A227] text-center">
            Shopping Cart
          </p>

          <h1
            className="text-6xl font-bold text-center text-[#1B2431] mt-4"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Your Cart
          </h1>

          <div className="bg-white rounded-3xl shadow-xl mt-16 p-10">

            <div className="flex justify-between border-b pb-6">

              <div>

                <h2 className="text-2xl font-bold">
                  Butter Chicken
                </h2>

                <p className="text-gray-500">
                  Quantity: 1
                </p>

              </div>

              <span className="text-2xl font-bold text-[#C9A227]">
                ₹229
              </span>

            </div>

            <div className="flex justify-between mt-10">

              <h2 className="text-3xl font-bold">
                Total
              </h2>

              <span className="text-3xl font-bold text-[#C9A227]">
                ₹229
              </span>

            </div>

            <button
              onClick={() => navigate("/checkout")}
              className="mt-10 w-full bg-[#1B2431] text-white py-4 rounded-full hover:bg-[#C9A227] transition"
            >
              Proceed to Checkout
            </button>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Cart;