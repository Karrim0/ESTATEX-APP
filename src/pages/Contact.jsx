import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We will contact you shortly.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const offices = [
    {
      city: "Dubai",
      address: "Business Bay, Dubai, UAE",
      phone: "+971 50 123 4567",
      email: "dubai@estatex.com",
    },
    {
      city: "Riyadh",
      address: "King Abdullah Road, Riyadh, KSA",
      phone: "+966 50 123 4567",
      email: "riyadh@estatex.com",
    },
    {
      city: "Cairo",
      address: "New Cairo, Cairo, Egypt",
      phone: "+20 100 123 4567",
      email: "cairo@estatex.com",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-900">
      {/* Hero */}
      <div className="bg-black py-24 border-b border-zinc-800">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-6xl font-serif text-white mb-6">Contact Us</h1>
          <p className="text-xl text-zinc-300 max-w-3xl mx-auto">
            Get in touch with our team of real estate professionals
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-3xl font-serif text-white mb-8">
              Send us a Message
            </h2>

            <div className="space-y-6">
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Your Name *"
                className="w-full px-6 py-4 bg-zinc-800 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none"
                required
              />

              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="Email Address *"
                className="w-full px-6 py-4 bg-zinc-800 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none"
                required
              />

              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="Phone Number"
                className="w-full px-6 py-4 bg-zinc-800 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none"
              />

              <input
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="Subject *"
                className="w-full px-6 py-4 bg-zinc-800 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none"
                required
              />

              <textarea
                rows="6"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Your Message *"
                className="w-full px-6 py-4 bg-zinc-800 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none resize-none"
                required
              ></textarea>

              <button
                onClick={handleSubmit}
                className="w-full py-4 bg-amber-600 text-white font-bold tracking-widest hover:bg-amber-700 transition-colors"
              >
                SEND MESSAGE
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-serif text-white mb-8">Our Offices</h2>

            <div className="space-y-8 mb-12">
              {offices.map((office, idx) => (
                <div key={idx} className="bg-zinc-800 p-6">
                  <h3 className="text-xl font-serif text-white mb-4">
                    {office.city}
                  </h3>
                  <div className="space-y-3 text-zinc-400">
                    <div className="flex items-start gap-3">
                      <MapPin size={20} className="shrink-0 mt-1" />
                      <span>{office.address}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={20} className="shrink-0" />
                      <a
                        href={`tel:${office.phone}`}
                        className="hover:text-amber-600 transition-colors"
                      >
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail size={20} className="shrink-0" />
                      <a
                        href={`mailto:${office.email}`}
                        className="hover:text-amber-600 transition-colors"
                      >
                        {office.email}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div className="bg-amber-600 p-6">
              <div className="flex items-center gap-3 text-white mb-4">
                <Clock size={24} />
                <h3 className="text-xl font-serif">Business Hours</h3>
              </div>
              <div className="text-amber-100 space-y-2">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span className="font-bold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span className="font-bold">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span className="font-bold">Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
