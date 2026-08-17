import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Checkout() {
  return (
    <>
      <Navbar />

      <section className="bg-[#F8F5F0] min-h-screen py-20">

        <div className="max-w-4xl mx-auto px-6">

          <p className="uppercase tracking-[6px] text-[#C9A227] text-center">
            Secure Checkout
          </p>

          <h1
            className="text-6xl font-bold text-center text-[#1B2431] mt-4"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Checkout
          </h1>

          <div className="bg-white rounded-3xl shadow-xl mt-16 p-10">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-xl px-5 py-4 focus:ring-2 focus:ring-[#C9A227] outline-none"
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-xl px-5 py-4 focus:ring-2 focus:ring-[#C9A227] outline-none"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl px-5 py-4 focus:ring-2 focus:ring-[#C9A227] outline-none"
              />

              <textarea
                rows="4"
                placeholder="Delivery Address"
                className="w-full border rounded-xl px-5 py-4 focus:ring-2 focus:ring-[#C9A227] outline-none"
              ></textarea>

              <select
                className="w-full border rounded-xl px-5 py-4 focus:ring-2 focus:ring-[#C9A227] outline-none"
              >
                <option>Cash on Delivery</option>
                <option>UPI</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>

              <div className="flex justify-between text-2xl font-bold mt-6">

                <span>Total</span>

                <span className="text-[#C9A227]">
                  ₹229
                </span>

              </div>

              <button
                type="submit"
                className="w-full bg-[#1B2431] hover:bg-[#C9A227] text-white py-4 rounded-full transition duration-300"
              >
                Place Order
              </button>

            </form>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Checkout;