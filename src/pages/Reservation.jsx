import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CalendarDays, Clock, Users, CheckCircle2 } from "lucide-react";

function Reservation() {
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e) => {
    e.preventDefault();

    const form = e.target;

    const bookingNumber =
      "SHZ-" + Math.floor(100000 + Math.random() * 900000);

    setBookingId(bookingNumber);
    setSubmitted(true);

    form.reset();
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-[#F8F5F0] py-20">

        <div className="max-w-7xl mx-auto px-6">

          {/* ================= HEADER ================= */}

          <div className="text-center max-w-4xl mx-auto">

            <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
              Reservations
            </p>

            <h1
              className="text-5xl md:text-6xl font-bold text-[#1B2431] mt-4"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Reserve Your Table
            </h1>

            <p className="text-gray-600 mt-6 text-lg leading-8">
              Join us at Shaziya Restaurant for an unforgettable dining
              experience. Choose your preferred date, time and number of
              guests below.
            </p>

          </div>


          {/* ================= MAIN SECTION ================= */}

          <div className="grid lg:grid-cols-2 gap-14 mt-16 items-stretch">


            {/* ================= LEFT SIDE ================= */}

            <div className="relative">

              <img
                src="/images/reservation.jpg"
                alt="Elegant dining at Shaziya Restaurant"
                className="rounded-3xl shadow-2xl w-full h-full min-h-[650px] object-cover"
              />

              {/* Image Overlay */}

              <div className="absolute inset-0 bg-black/35 rounded-3xl"></div>


              {/* Image Content */}

              <div className="absolute bottom-0 left-0 right-0 p-10 text-white">

                <p className="uppercase tracking-[4px] text-[#C9A227] font-semibold">
                  Shaziya Restaurant
                </p>

                <h2
                  className="text-4xl md:text-5xl font-bold mt-3"
                  style={{ fontFamily: "Playfair Display, serif" }}
                >
                  Your Table Awaits
                </h2>

                <p className="text-gray-200 mt-5 text-lg leading-8 max-w-xl">
                  Whether it's a romantic dinner, family celebration,
                  business gathering or a special occasion, we look forward
                  to welcoming you.
                </p>

              </div>

            </div>


            {/* ================= RIGHT SIDE ================= */}

            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">

              {!submitted ? (

                <>
                  <div className="mb-8">

                    <p className="text-[#C9A227] uppercase tracking-[3px] font-semibold text-sm">
                      Book Your Experience
                    </p>

                    <h2
                      className="text-3xl md:text-4xl font-bold text-[#1B2431] mt-2"
                      style={{ fontFamily: "Playfair Display, serif" }}
                    >
                      Reservation Details
                    </h2>

                    <p className="text-gray-500 mt-3">
                      Please provide your details and preferred dining time.
                    </p>

                  </div>


                  <form
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >

                    {/* Name */}

                    <div>

                      <label className="block text-sm font-semibold text-[#1B2431] mb-2">
                        Full Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        required
                        className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-[#C9A227]"
                      />

                    </div>


                    {/* Email + Phone */}

                    <div className="grid md:grid-cols-2 gap-5">

                      <div>

                        <label className="block text-sm font-semibold text-[#1B2431] mb-2">
                          Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          required
                          className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-[#C9A227]"
                        />

                      </div>


                      <div>

                        <label className="block text-sm font-semibold text-[#1B2431] mb-2">
                          Phone Number
                        </label>

                        <input
                          type="tel"
                          name="phone"
                          placeholder="+91 XXXXX XXXXX"
                          required
                          className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-[#C9A227]"
                        />

                      </div>

                    </div>


                    {/* Date + Time */}

                    <div className="grid md:grid-cols-2 gap-5">

                      <div>

                        <label className="flex items-center gap-2 text-sm font-semibold text-[#1B2431] mb-2">
                          <CalendarDays size={17} className="text-[#C9A227]" />
                          Date
                        </label>

                        <input
                          type="date"
                          name="date"
                          min={today}
                          required
                          className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-[#C9A227]"
                        />

                      </div>


                      <div>

                        <label className="flex items-center gap-2 text-sm font-semibold text-[#1B2431] mb-2">
                          <Clock size={17} className="text-[#C9A227]" />
                          Time
                        </label>

                        <input
                          type="time"
                          name="time"
                          required
                          className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-[#C9A227]"
                        />

                      </div>

                    </div>


                    {/* Guests */}

                    <div>

                      <label className="flex items-center gap-2 text-sm font-semibold text-[#1B2431] mb-2">
                        <Users size={17} className="text-[#C9A227]" />
                        Number of Guests
                      </label>

                      <select
                        name="guests"
                        required
                        defaultValue=""
                        className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-[#C9A227] bg-white"
                      >

                        <option value="" disabled>
                          Select number of guests
                        </option>

                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5 Guests</option>
                        <option value="6">6 Guests</option>
                        <option value="7">7 Guests</option>
                        <option value="8">8 Guests</option>
                        <option value="9">9 Guests</option>
                        <option value="10">10 Guests</option>
                        <option value="11+">11+ Guests</option>

                      </select>

                    </div>


                    {/* Special Requests */}

                    <div>

                      <label className="block text-sm font-semibold text-[#1B2431] mb-2">
                        Special Requests
                      </label>

                      <textarea
                        name="requests"
                        rows="4"
                        placeholder="Birthday celebration, window table, dietary preferences, etc."
                        className="w-full border border-gray-300 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227] focus:border-[#C9A227] resize-none"
                      ></textarea>

                    </div>


                    {/* Submit */}

                    <button
                      type="submit"
                      className="w-full bg-[#1B2431] hover:bg-[#C9A227] text-white py-4 rounded-xl text-lg font-semibold transition duration-300 shadow-lg"
                    >
                      Confirm Reservation
                    </button>


                    <p className="text-center text-gray-400 text-sm">
                      Your reservation request will be confirmed after
                      availability is checked.
                    </p>

                  </form>
                </>

              ) : (

                /* ================= SUCCESS MESSAGE ================= */

                <div className="flex flex-col items-center justify-center text-center min-h-[600px]">

                  <CheckCircle2
                    size={80}
                    className="text-[#C9A227]"
                    strokeWidth={1.5}
                  />

                  <p className="uppercase tracking-[4px] text-[#C9A227] font-semibold mt-8">
                    Reservation Received
                  </p>

                  <h2
                    className="text-4xl md:text-5xl font-bold text-[#1B2431] mt-3"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    Thank You!
                  </h2>

                  <p className="text-gray-600 text-lg leading-8 mt-6 max-w-md">
                    Your reservation request has been received. We look
                    forward to welcoming you to Shaziya Restaurant.
                  </p>


                  {/* Booking Number */}

                  <div className="bg-[#F8F5F0] rounded-2xl px-8 py-6 mt-8">

                    <p className="text-gray-500 text-sm uppercase tracking-[3px]">
                      Booking Reference
                    </p>

                    <p className="text-2xl font-bold text-[#C9A227] mt-2">
                      {bookingId}
                    </p>

                  </div>


                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-8 border-2 border-[#1B2431] hover:bg-[#1B2431] hover:text-white text-[#1B2431] px-8 py-3 rounded-full font-semibold transition duration-300"
                  >
                    Make Another Reservation
                  </button>

                </div>

              )}

            </div>

          </div>


          {/* ================= INFORMATION ================= */}

          <div className="grid md:grid-cols-3 gap-6 mt-16">

            <div className="bg-white rounded-2xl p-8 text-center shadow-md">

              <CalendarDays
                className="mx-auto text-[#C9A227]"
                size={35}
              />

              <h3 className="text-xl font-bold text-[#1B2431] mt-4">
                Plan Ahead
              </h3>

              <p className="text-gray-500 mt-2">
                Reserve your table in advance for a relaxed dining experience.
              </p>

            </div>


            <div className="bg-white rounded-2xl p-8 text-center shadow-md">

              <Clock
                className="mx-auto text-[#C9A227]"
                size={35}
              />

              <h3 className="text-xl font-bold text-[#1B2431] mt-4">
                Opening Hours
              </h3>

              <p className="text-gray-500 mt-2">
                Monday – Sunday
                <br />
                11:00 AM – 11:00 PM
              </p>

            </div>


            <div className="bg-white rounded-2xl p-8 text-center shadow-md">

              <Users
                className="mx-auto text-[#C9A227]"
                size={35}
              />

              <h3 className="text-xl font-bold text-[#1B2431] mt-4">
                Celebrations
              </h3>

              <p className="text-gray-500 mt-2">
                Planning a special occasion? Let us know in your requests.
              </p>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Reservation;