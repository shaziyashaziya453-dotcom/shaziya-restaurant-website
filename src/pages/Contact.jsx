import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

function Contact() {
  return (
    <>
      <Navbar />

      <section className="bg-[#F8F5F0] py-20 min-h-screen">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <p className="uppercase tracking-[6px] text-[#C9A227] text-center font-semibold">
            Get In Touch
          </p>

          <h1
            className="text-6xl font-bold text-center text-[#1B2431] mt-4"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Contact Us
          </h1>

          <p className="text-center text-gray-600 text-lg max-w-2xl mx-auto mt-6">
            We'd love to hear from you. Reserve a table, ask a question,
            or simply say hello.
          </p>


          {/* Contact Information + Form */}

          <div className="grid lg:grid-cols-2 gap-14 mt-20">

            {/* Contact Information */}

            <div className="bg-white rounded-3xl shadow-xl p-10">

              <h2
                className="text-3xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Contact Information
              </h2>

              <div className="space-y-8 mt-10">

                {/* Address */}

                <div className="flex gap-5">
                  <MapPin
                    className="text-[#C9A227] flex-shrink-0"
                    size={28}
                  />

                  <div>
                    <h3 className="font-semibold text-xl">
                      Address
                    </h3>

                    <p className="text-gray-600">
                      Hyderabad, Telangana, India
                    </p>
                  </div>
                </div>


                {/* Phone */}

                <div className="flex gap-5">
                  <Phone
                    className="text-[#C9A227] flex-shrink-0"
                    size={28}
                  />

                  <div>
                    <h3 className="font-semibold text-xl">
                      Phone
                    </h3>

                    <p className="text-gray-600">
                      +91 98765 43210
                    </p>
                  </div>
                </div>


                {/* Email */}

                <div className="flex gap-5">
                  <Mail
                    className="text-[#C9A227] flex-shrink-0"
                    size={28}
                  />

                  <div>
                    <h3 className="font-semibold text-xl">
                      Email
                    </h3>

                    <p className="text-gray-600">
                      info@shaziyarestaurant.com
                    </p>
                  </div>
                </div>


                {/* Opening Hours */}

                <div className="flex gap-5">
                  <Clock
                    className="text-[#C9A227] flex-shrink-0"
                    size={28}
                  />

                  <div>
                    <h3 className="font-semibold text-xl">
                      Opening Hours
                    </h3>

                    <p className="text-gray-600">
                      Monday – Sunday
                    </p>

                    <p className="text-gray-600">
                      11:00 AM – 11:00 PM
                    </p>
                  </div>
                </div>

              </div>

            </div>


            {/* Contact Form */}

            <div className="bg-white rounded-3xl shadow-xl p-10">

              <h2
                className="text-3xl font-bold text-[#1B2431]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Send a Message
              </h2>

              <form className="space-y-6 mt-10">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                />

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full border rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-[#1B2431] hover:bg-[#C9A227] text-white py-4 rounded-xl transition duration-300"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>


          {/* ================= MAP SECTION ================= */}

          <div className="mt-20">

            <div className="text-center mb-10">

              <p className="uppercase tracking-[6px] text-[#C9A227] font-semibold">
                Find Us
              </p>

              <h2
                className="text-5xl font-bold text-[#1B2431] mt-4"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Visit Shaziya Restaurant
              </h2>

              <p className="text-gray-600 text-lg mt-4">
                Hyderabad, Telangana, India
              </p>

            </div>


            {/* Google Maps */}

            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

              <iframe
                title="Shaziya Restaurant Location"
                src="https://www.google.com/maps?q=Hyderabad,+Telangana,+India&output=embed"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>

            </div>


            {/* Directions Button */}

            <div className="text-center mt-8">

              <a
                href="https://www.google.com/maps/search/?api=1&query=Hyderabad%2C%20Telangana%2C%20India"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#C9A227] hover:bg-[#b88d12] text-white px-10 py-4 rounded-full text-lg font-semibold transition duration-300 shadow-lg"
              >
                📍 Get Directions
              </a>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
}

export default Contact;