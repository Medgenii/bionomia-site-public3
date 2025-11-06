import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Composant qui scroll automatiquement en haut de la page
 * lors des changements de route
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Scroll vers le haut avec un comportement fluide
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant', // 'instant' pour un scroll immédiat, 'smooth' pour un scroll fluide
    });
  }, [pathname]); // Se déclenche à chaque changement de route

  return null; // Ce composant ne rend rien visuellement
};

export default ScrollToTop;
