import { useEffect, useState } from 'react';
import { Star, Award, Truck, Shield } from 'lucide-react';

const TrustBar = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 200);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const trustItems = [
    { icon: Star, text: '4,8/5 - 2487 avis' },
    { icon: Award, text: 'Certifié GMP ISO' },
    { icon: Truck, text: 'Livraison 24-48h' },
    { icon: Shield, text: 'Satisfaction garantie' },
  ];

  return (
    <div
      className={`fixed top-20 lg:top-24 left-0 right-0 z-40 bg-neutral-50 shadow-sm transition-all duration-base ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5 pointer-events-none'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-around items-center py-4 gap-4">
          {trustItems.map((item, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <item.icon size={20} className="text-primary-500" />
              <span className="text-sm font-body text-neutral-700">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBar;
