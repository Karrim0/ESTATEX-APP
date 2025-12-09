import { useState } from "react";
import { Globe, DollarSign, Menu, X, Phone, Heart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCurrency } from "../../context/AppContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { currency, setCurrency } = useCurrency();
  const [language, setLanguage] = useState("EN");
  const navigate = useNavigate();

  const toggleCurrency = () => {
    setCurrency(currency === "USD" ? "AED" : "USD");
  };

  const toggleLanguage = () => {
    setLanguage(language === "EN" ? "AR" : "EN");
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Top Bar - Contact Info (Hidden on mobile) */}
        <div className="hidden lg:flex items-center justify-between py-3 border-b border-gray-100">
          <div className="flex items-center gap-6 text-sm text-gray-600">
            <a
              href="tel:+97150123456"
              className="flex items-center gap-2 hover:text-amber-600 transition-colors"
            >
              <Phone size={14} />
              <span>+971 50 123 4567</span>
            </a>
            <span className="text-gray-300">|</span>
            <a
              href="mailto:info@estatex.com"
              className="hover:text-amber-600 transition-colors"
            >
              info@estatex.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleCurrency}
              className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium"
            >
              <DollarSign size={14} />
              <span>{currency}</span>
            </button>
            <span className="text-gray-300">|</span>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium"
            >
              <Globe size={14} />
              <span>{language}</span>
            </button>
          </div>
        </div>

        {/* Main Navigation */}
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div className="text-2xl font-serif text-gray-900 tracking-wider font-bold">
              ESTATE<span className="text-amber-600">X</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link
              to="/"
              className="text-gray-900 hover:text-amber-600 transition-colors font-semibold tracking-wide text-sm"
            >
              PROPERTIES
            </Link>
            <Link
              to="/about"
              className="text-gray-600 hover:text-amber-600 transition-colors font-semibold tracking-wide text-sm"
            >
              ABOUT
            </Link>
            <Link
              to="/services"
              className="text-gray-600 hover:text-amber-600 transition-colors font-semibold tracking-wide text-sm"
            >
              SERVICES
            </Link>
            <Link
              to="/contact"
              className="text-gray-600 hover:text-amber-600 transition-colors font-semibold tracking-wide text-sm"
            >
              CONTACT
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => navigate("/saved")}
              className="relative p-2 text-gray-600 hover:text-amber-600 transition-colors"
              aria-label="Saved Properties"
            >
              <Heart size={22} />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber-600 text-white text-xs rounded-full flex items-center justify-center font-bold">
                0
              </span>
            </button>

            <button className="px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold tracking-widest text-sm rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all shadow-md hover:shadow-lg active:scale-95">
              LIST PROPERTY
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-gray-900 p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 animate-in slide-in-from-top duration-300">
          <div className="container mx-auto px-4 sm:px-6 py-6 space-y-6">
            {/* Mobile Navigation */}
            <nav className="flex flex-col gap-1">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-900 hover:text-amber-600 hover:bg-amber-50 transition-all font-semibold tracking-wide py-3 px-4 rounded-lg"
              >
                PROPERTIES
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-600 hover:text-amber-600 hover:bg-amber-50 transition-all font-semibold tracking-wide py-3 px-4 rounded-lg"
              >
                ABOUT
              </Link>
              <Link
                to="/services"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-600 hover:text-amber-600 hover:bg-amber-50 transition-all font-semibold tracking-wide py-3 px-4 rounded-lg"
              >
                SERVICES
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-600 hover:text-amber-600 hover:bg-amber-50 transition-all font-semibold tracking-wide py-3 px-4 rounded-lg"
              >
                CONTACT
              </Link>
              <Link
                to="/saved"
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-600 hover:text-amber-600 hover:bg-amber-50 transition-all font-semibold tracking-wide py-3 px-4 rounded-lg flex items-center gap-2"
              >
                <Heart size={18} />
                SAVED PROPERTIES
              </Link>
            </nav>

            {/* Mobile Settings */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={toggleCurrency}
                className="flex-1 py-3 bg-gray-100 text-gray-900 font-semibold hover:bg-gray-200 transition-colors rounded-lg"
              >
                {currency}
              </button>
              <button
                onClick={toggleLanguage}
                className="flex-1 py-3 bg-gray-100 text-gray-900 font-semibold hover:bg-gray-200 transition-colors rounded-lg"
              >
                {language}
              </button>
            </div>

            {/* Mobile CTA */}
            <button className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white font-bold tracking-widest rounded-lg hover:from-amber-700 hover:to-orange-700 transition-all shadow-md">
              LIST PROPERTY
            </button>

            {/* Mobile Contact */}
            <div className="pt-4 border-t border-gray-200 space-y-3">
              <a
                href="tel:+97150123456"
                className="flex items-center gap-3 text-gray-600 hover:text-amber-600 transition-colors"
              >
                <Phone size={16} />
                <span className="text-sm font-medium">+971 50 123 4567</span>
              </a>
              <a
                href="mailto:info@estatex.com"
                className="text-gray-600 hover:text-amber-600 transition-colors text-sm font-medium"
              >
                info@estatex.com
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
