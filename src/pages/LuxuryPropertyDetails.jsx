import { useState } from "react";
import { 
  ArrowLeft, 
  Heart, 
  Share2, 
  MapPin, 
  Phone,
  Mail,
  Check,
  Calendar
} from "lucide-react";

const LuxuryPropertyDetails = () => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const property = {
    id: 1,
    title: "Waterfront Villa with Private Beach",
    location: "Palm Jumeirah, Dubai",
    price: 15000000,
    type: "Sale",
    beds: 6,
    baths: 7,
    sqft: 12000,
    yearBuilt: 2023,
    description: "An extraordinary waterfront estate offering unparalleled luxury and privacy. This architectural masterpiece features soaring ceilings, floor-to-ceiling windows, and direct beach access. Every detail has been meticulously crafted to create a sanctuary of sophistication and comfort.",
    features: [
      "Private beach access",
      "Infinity pool",
      "Home theater",
      "Wine cellar",
      "Smart home automation",
      "Private gym",
      "Elevator",
      "Staff quarters",
      "Gourmet kitchen",
      "Landscaped gardens"
    ],
    agent: {
      name: "Michael Anderson",
      title: "Senior Property Consultant",
      company: "Luxury Estates International",
      phone: "+971 50 123 4567",
      email: "m.anderson@luxuryestates.com",
      image: "https://ui-avatars.com/api/?name=Michael+Anderson&background=d97706&color=fff&size=200"
    },
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1600",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1600",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600"
    ]
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleSubmit = () => {
    alert('Message sent! An agent will contact you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-zinc-900">
      
      {/* Top Bar */}
      <div className="bg-black border-b border-zinc-800">
        <div className="container mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => window.history.back()}
              className="flex items-center gap-3 text-white hover:text-amber-600 transition-colors"
            >
              <ArrowLeft size={20} />
              <span className="font-medium tracking-wide">BACK TO LISTINGS</span>
            </button>

            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: property.title,
                      url: window.location.href
                    });
                  }
                }}
                className="w-12 h-12 border border-zinc-700 flex items-center justify-center text-white hover:border-amber-600 hover:text-amber-600 transition-colors"
              >
                <Share2 size={20} />
              </button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className={`w-12 h-12 border flex items-center justify-center transition-colors ${
                  isFavorite
                    ? 'bg-amber-600 border-amber-600 text-white'
                    : 'border-zinc-700 text-white hover:border-amber-600 hover:text-amber-600'
                }`}
              >
                <Heart size={20} className={isFavorite ? 'fill-current' : ''} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        
        {/* Image Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-16">
          {/* Large Image */}
          <div className="md:col-span-3 aspect-[16/9] bg-zinc-800 overflow-hidden">
            <img
              src={property.images[selectedImage]}
              alt="Property"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 md:grid-cols-1 gap-4">
            {property.images.map((img, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square bg-zinc-800 overflow-hidden cursor-pointer transition-all ${
                  selectedImage === idx
                    ? 'ring-2 ring-amber-600'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img
                  src={img}
                  alt={`View ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Left - Property Details */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Header */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <span className="bg-amber-600 text-white px-4 py-1.5 text-xs font-bold tracking-widest">
                  FOR {property.type.toUpperCase()}
                </span>
              </div>

              <h1 className="text-5xl font-serif text-white mb-6 leading-tight">
                {property.title}
              </h1>

              <div className="flex items-center text-zinc-400 mb-8">
                <MapPin size={20} className="mr-3" />
                <span className="text-lg">{property.location}</span>
              </div>

              <div className="text-6xl font-light text-white mb-2">
                {formatPrice(property.price)}
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-zinc-800"></div>

            {/* Key Details */}
            <div className="grid grid-cols-4 gap-8">
              <div>
                <div className="text-4xl font-light text-white mb-2">{property.beds}</div>
                <div className="text-zinc-500 uppercase tracking-widest text-xs">Bedrooms</div>
              </div>
              <div>
                <div className="text-4xl font-light text-white mb-2">{property.baths}</div>
                <div className="text-zinc-500 uppercase tracking-widest text-xs">Bathrooms</div>
              </div>
              <div>
                <div className="text-4xl font-light text-white mb-2">{property.sqft.toLocaleString()}</div>
                <div className="text-zinc-500 uppercase tracking-widest text-xs">Square Feet</div>
              </div>
              <div>
                <div className="text-4xl font-light text-white mb-2">{property.yearBuilt}</div>
                <div className="text-zinc-500 uppercase tracking-widest text-xs">Year Built</div>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-zinc-800"></div>

            {/* Description */}
            <div>
              <h2 className="text-2xl font-serif text-white mb-6">Property Overview</h2>
              <p className="text-zinc-300 text-lg leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Features */}
            <div>
              <h2 className="text-2xl font-serif text-white mb-8">Property Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {property.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-amber-600 flex items-center justify-center shrink-0">
                      <Check size={16} className="text-white" />
                    </div>
                    <span className="text-zinc-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Agent Contact */}
          <div className="lg:col-span-1">
            <div className="sticky top-8 bg-zinc-800 p-8">
              
              {/* Agent Info */}
              <div className="text-center mb-8 pb-8 border-b border-zinc-700">
                <img
                  src={property.agent.image}
                  alt={property.agent.name}
                  className="w-32 h-32 mx-auto mb-6"
                />
                <h3 className="text-2xl font-serif text-white mb-2">
                  {property.agent.name}
                </h3>
                <p className="text-zinc-400 mb-1">{property.agent.title}</p>
                <p className="text-zinc-500 text-sm">{property.agent.company}</p>
              </div>

              {/* Contact Inputs */}
              <div className="space-y-4 mb-8">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Your Name"
                  className="w-full px-4 py-4 bg-zinc-900 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none"
                />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Email Address"
                  className="w-full px-4 py-4 bg-zinc-900 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none"
                />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="Phone Number"
                  className="w-full px-4 py-4 bg-zinc-900 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none"
                />
                <textarea
                  rows="4"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Message"
                  className="w-full px-4 py-4 bg-zinc-900 border border-zinc-700 text-white focus:border-amber-600 focus:outline-none resize-none"
                ></textarea>
                <button
                  onClick={handleSubmit}
                  className="w-full py-4 bg-amber-600 text-white font-bold tracking-widest hover:bg-amber-700 transition-colors"
                >
                  REQUEST INFORMATION
                </button>
              </div>

              {/* Direct Contact */}
              <div className="space-y-3">
                <a
                  href={`tel:${property.agent.phone}`}
                  className="w-full flex items-center justify-center gap-3 py-4 border border-zinc-700 text-white hover:border-amber-600 hover:text-amber-600 transition-colors"
                >
                  <Phone size={20} />
                  <span className="font-medium tracking-wide">CALL NOW</span>
                </a>
                <a
                  href={`mailto:${property.agent.email}`}
                  className="w-full flex items-center justify-center gap-3 py-4 border border-zinc-700 text-white hover:border-amber-600 hover:text-amber-600 transition-colors"
                >
                  <Mail size={20} />
                  <span className="font-medium tracking-wide">EMAIL</span>
                </a>
              </div>

              {/* Schedule Tour */}
              <div className="mt-8 pt-8 border-t border-zinc-700">
                <button className="w-full flex items-center justify-center gap-3 py-4 bg-white text-black font-bold tracking-widest hover:bg-zinc-100 transition-colors">
                  <Calendar size={20} />
                  <span>SCHEDULE VIEWING</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LuxuryPropertyDetails;