import { Home, Key, TrendingUp, FileText, Shield, Users } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Property Sales",
      description:
        "Expert guidance through every step of buying or selling luxury properties",
    },
    {
      icon: Key,
      title: "Property Rentals",
      description:
        "Comprehensive rental services for residential and commercial properties",
    },
    {
      icon: TrendingUp,
      title: "Investment Advisory",
      description:
        "Strategic advice on property investments and portfolio management",
    },
    {
      icon: FileText,
      title: "Property Management",
      description: "Full-service property management for owners and investors",
    },
    {
      icon: Shield,
      title: "Legal Consultation",
      description: "Expert legal support for all property transactions",
    },
    {
      icon: Users,
      title: "Relocation Services",
      description:
        "Complete relocation assistance for individuals and families",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-900">
      {/* Hero */}
      <div className="bg-black py-24 border-b border-zinc-800">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-6xl font-serif text-white mb-6">Our Services</h1>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Comprehensive real estate solutions tailored to your unique needs
          </p>
        </div>
      </div>

      {/* Services Grid */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-zinc-800 p-8 hover:bg-zinc-750 transition-colors group"
            >
              <div className="w-16 h-16 bg-amber-600 flex items-center justify-center mb-6 group-hover:bg-amber-700 transition-colors">
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-2xl font-serif text-white mb-4">
                {service.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-amber-600 py-24">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl font-serif text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-amber-100 mb-8 max-w-2xl mx-auto">
            Contact our team today to discuss how we can help you achieve your
            real estate goals
          </p>
          <button className="px-12 py-4 bg-black text-white font-bold tracking-widest hover:bg-zinc-900 transition-colors">
            CONTACT US
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;
