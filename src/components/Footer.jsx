import {
  MapPin,
  Phone,
  Mail,
  Clock,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#111827] text-white pt-20">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

        {/* Restaurant */}
        <div>
          <h2
            className="text-3xl font-bold text-[#C9A227]"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Shaziya Restaurant
          </h2>

          <p className="mt-6 text-gray-300 leading-7">
            Bringing together authentic Indian, Korean, Japanese,
            Italian, Chinese, Seafood and Continental flavours
            in an elegant fine dining atmosphere.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-[#C9A227] mb-6">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-[#C9A227] cursor-pointer transition">Home</li>
            <li className="hover:text-[#C9A227] cursor-pointer transition">Menu</li>
            <li className="hover:text-[#C9A227] cursor-pointer transition">About</li>
            <li className="hover:text-[#C9A227] cursor-pointer transition">Gallery</li>
            <li className="hover:text-[#C9A227] cursor-pointer transition">Reservation</li>
            <li className="hover:text-[#C9A227] cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-[#C9A227] mb-6">
            Contact
          </h3>

          <div className="space-y-4">

            <p className="flex gap-3 items-center">
              <MapPin className="text-[#C9A227]" size={20} />
              Hyderabad, Telangana
            </p>

            <p className="flex gap-3 items-center">
              <Phone className="text-[#C9A227]" size={20} />
              +91 98765 43210
            </p>

            <p className="flex gap-3 items-center">
              <Mail className="text-[#C9A227]" size={20} />
              info@shaziyarestaurant.com
            </p>

          </div>
        </div>

        {/* Opening Hours */}
        <div>
          <h3 className="text-xl font-semibold text-[#C9A227] mb-6">
            Opening Hours
          </h3>

          <p className="flex items-center gap-3 mb-4">
            <Clock className="text-[#C9A227]" size={20} />
            Monday – Sunday
          </p>

          <p className="text-gray-300">
            11:00 AM – 11:00 PM
          </p>

        </div>

      </div>

      <div className="border-t border-gray-700 mt-16 py-6 text-center text-gray-400">
        © 2025 Shaziya Restaurant. Crafted with ❤️ for unforgettable dining experiences.
      </div>

    </footer>
  );
}

export default Footer;