import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingCart } from 'lucide-react';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil', path: '/' },
    { name: 'Produits', path: '/produit/beauty-collagen-60s' },
    { name: 'Analyse IA', path: '/analyse-ia' },
    { name: 'Contact', path: '/contact' },
    { name: 'À Propos', path: '/a-propos' },
  ];

  const handleNavigation = (path: string) => {
    // Reset mobile menu
    setIsMobileMenuOpen(false);
    
    // Smooth scroll if staying on same page
    if (path === '/' && location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-base ${
        isScrolled ? 'bg-neutral-50/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20 lg:h-24">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl lg:text-3xl font-heading font-bold text-primary-500 tracking-wider">
              BIONOMIA
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-body font-light text-sm tracking-wider transition-colors duration-fast ${
                  location.pathname === link.path
                    ? 'text-primary-500'
                    : 'text-neutral-700 hover:text-primary-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA + Cart */}
          <div className="hidden md:flex items-center space-x-4">
            <Link to="/panier" className="relative p-2 text-neutral-700 hover:text-primary-500 transition-colors">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span>
            </Link>
            <Link to="/produit/beauty-collagen-60s" className="btn-primary">
              Découvrir
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-neutral-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-neutral-50 border-t border-neutral-200">
          <div className="container mx-auto px-6 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-2 font-body text-base ${
                  location.pathname === link.path
                    ? 'text-primary-500 font-medium'
                    : 'text-neutral-700'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <Link
                to="/panier"
                className="flex items-center space-x-2 py-2 text-neutral-700"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <ShoppingCart size={20} />
                <span>Panier (0)</span>
              </Link>
              <Link
                to="/produit/beauty-collagen-60s"
                className="btn-primary w-full text-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Découvrir
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
