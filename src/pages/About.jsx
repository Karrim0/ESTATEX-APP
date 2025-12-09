import { Award, Users, Target, TrendingUp } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Award, value: "15+", label: "Years of Excellence" },
    { icon: Users, value: "5,000+", label: "Happy Clients" },
    { icon: Target, value: "$2B+", label: "Properties Sold" },
    { icon: TrendingUp, value: "98%", label: "Client Satisfaction" },
  ];

  return (
    <div className="min-h-screen bg-zinc-900">
      {/* Hero Section */}
      <div className="relative bg-black py-24">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000')",
          }}
        />
        <div className="relative container mx-auto px-6 text-center">
          <h1 className="text-6xl font-serif text-white mb-6">
            About ESTATE<span className="text-amber-600">X</span>
          </h1>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Leading the Middle East real estate market with exceptional
            properties and unmatched service excellence
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-zinc-800 py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-amber-600" />
                <div className="text-5xl font-light text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-zinc-400 uppercase tracking-wider text-xs">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-serif text-white mb-6">Our Story</h2>
            <p className="text-zinc-300 text-lg leading-relaxed mb-6">
              Founded in 2008, ESTATEX has grown to become one of the most
              trusted names in Middle Eastern real estate. Our commitment to
              excellence and client satisfaction has earned us a reputation for
              delivering extraordinary results.
            </p>
            <p className="text-zinc-300 text-lg leading-relaxed">
              We specialize in luxury properties across Dubai, Riyadh, Cairo,
              and other prime locations, offering our clients access to the
              finest real estate opportunities in the region.
            </p>
          </div>
          <div className="aspect-square bg-zinc-800 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800"
              alt="About"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="bg-zinc-800 py-24">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-serif text-white text-center mb-16">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Integrity",
                desc: "Transparency and honesty in every transaction",
              },
              {
                title: "Excellence",
                desc: "Delivering beyond expectations, always",
              },
              {
                title: "Innovation",
                desc: "Embracing technology to serve you better",
              },
            ].map((value, idx) => (
              <div key={idx} className="text-center p-8">
                <h3 className="text-2xl font-serif text-white mb-4">
                  {value.title}
                </h3>
                <p className="text-zinc-400">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
