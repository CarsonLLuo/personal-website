import { useEffect, useState } from 'react';

const SCROLL_DELTA_THRESHOLD = 6;

export function useNavVisibility(isHome) {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const threshold = isHome ? window.innerHeight * 0.08 : 120;
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollY;

      if (currentY <= threshold) {
        setIsHidden(false);
      } else if (delta > SCROLL_DELTA_THRESHOLD) {
        setIsHidden(true);
      } else if (delta < -SCROLL_DELTA_THRESHOLD) {
        setIsHidden(false);
      }

      lastScrollY = currentY;
    };

    setIsHidden(false);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [isHome]);

  return isHidden;
}
