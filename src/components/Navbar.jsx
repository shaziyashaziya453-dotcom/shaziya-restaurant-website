import { NavLink } from "react-router-dom";

function Navbar() {
  const navItems = [
    { name: "Home", path: "/" },
    { name: "Menu", path: "/menu" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Reservation", path: "/reservation" },
    { name: "Reviews", path: "/reviews" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#111827]/90 backdrop-blur-md border-b border-[#C9A227]/20 shadow-lg">

      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

        {/* Logo */}

        <NavLink
          to="/"
          className="text-4xl font-bold text-[#C9A227] tracking-wide"
          style={{ fontFamily: "Playfair Display, serif" }}
        >
          Shaziya Restaurant
        </NavLink>

        {/* Navigation */}

        <div className="hidden md:flex items-center gap-10">

          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative text-lg transition duration-300 ${
                  isActive
                    ? "text-[#C9A227]"
                    : "text-gray-200 hover:text-[#C9A227]"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

        </div>

      </div>

    </nav>
  );
}

export default Navbar;