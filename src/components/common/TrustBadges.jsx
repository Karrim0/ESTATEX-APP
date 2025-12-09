import { Shield, Award, Users, Star } from "lucide-react";

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      title: "Verified Properties",
      description: "100% verified listings",
    },
    {
      icon: Award,
      title: "Award Winning",
      description: "Best Real Estate Platform 2024",
    },
    {
      icon: Users,
      title: "Trusted Community",
      description: "10,000+ happy clients",
    },
    {
      icon: Star,
      title: "Top Rated",
      description: "4.9/5 average rating",
    },
  ];

  return (
    <div className="bg-gradient-to-br from-amber-50 to-orange-50 py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {badges.map((badge, index) => (
            <div
              key={index}
              className="text-center group hover:scale-105 transition-transform"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg group-hover:shadow-xl transition-shadow mb-4">
                <badge.icon className="text-amber-600" size={28} />
              </div>
              <h4 className="font-bold text-gray-900 mb-1 text-sm sm:text-base">
                {badge.title}
              </h4>
              <p className="text-xs sm:text-sm text-gray-600">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;
