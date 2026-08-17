import {
  UtensilsCrossed,
  Users,
  Star,
  Award,
} from "lucide-react";

function Stats() {
  const stats = [
    {
      icon: <UtensilsCrossed size={42} />,
      number: "75+",
      title: "Signature Dishes",
    },
    {
      icon: <Users size={42} />,
      number: "10K+",
      title: "Happy Customers",
    },
    {
      icon: <Star size={42} />,
      number: "4.9",
      title: "Customer Rating",
    },
    {
      icon: <Award size={42} />,
      number: "15+",
      title: "Years Experience",
    },
  ];

  return (
    <section className="py-24 bg-[#1B2431]">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {stats.map((item, index) => (

            <div
              key={index}
              className="text-center text-white"
            >

              <div className="flex justify-center text-[#C9A227] mb-6">
                {item.icon}
              </div>

              <h2
                className="text-5xl font-bold text-[#C9A227]"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                {item.number}
              </h2>

              <p className="mt-4 text-lg text-gray-300">
                {item.title}
              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;