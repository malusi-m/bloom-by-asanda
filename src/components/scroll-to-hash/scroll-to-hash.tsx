import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Mounted once in App — makes in-app links like `/#faq-section` actually
 * scroll to that element. React Router doesn't do this on its own for
 * client-side navigation (only real page loads get native anchor scroll). */
const ScrollToHash = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0 });
      return;
    }
    // Wait a tick for the destination route's content to render before
    // looking up the element.
    const id = hash.replace('#', '');
    const timeout = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(timeout);
  }, [hash, pathname]);

  return null;
};

export default ScrollToHash;
