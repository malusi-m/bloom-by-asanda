import './navbar.css'
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/cart-context';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=new', label: 'New Arrivals' },
  { to: '/shop?category=sale', label: 'Sale' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cartCount, openCart } = useCart();
  const { pathname } = useLocation();

  return (
    <>
      <nav className="grid navbar">
        <Link className="logo" to="/" aria-label="Bloom Home">Bloom</Link>

        <ul className="navlinks">
          <li className="navlink"><Link to="/shop">Shop</Link></li>
          <li className="navlink"><Link to="/shop?category=new">New Arrivals</Link></li>
          <li className="navlink"><Link to="/shop?category=sale">Sale</Link></li>
          <li className="navlink"><Link to="/about">About</Link></li>
          <li className="navlink"><Link to="/contact">Contact</Link></li>
        </ul>

        <a 
          href="https://wa.me/0750443440"
          target="_blank"
          rel="nonopener noreferrer"
          className="btn nav-btn"
        >
        Whatsapp Us
        </a>
        {/* <button className="btn nav-btn">Join Whatsapp</button> */}

        {/* Cart, visible on all breakpoints */}
        <button className="cart-icon" aria-label="Cart" onClick={openCart}>
          <span className="cart-icon__glyph">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            {cartCount > 0 && <span className="cart-icon__badge">{cartCount}</span>}
          </span>
        </button>

        <button
          className="hamburger-icon"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile dropdown */}
      <ul className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {NAV_LINKS.map((link) => {
          const isActive = link.to === '/' ? pathname === '/' : pathname.startsWith(link.to.split('?')[0]);
          return (
            <li key={link.to} className={`mobile-menu__item ${isActive ? 'is-active' : ''}`}>
              <Link to={link.to} onClick={() => setMenuOpen(false)}>{link.label}</Link>
            </li>
          );
        })}
        <li className="mobile-menu__cta">
          <a
            href="https://wa.me/0750443440"
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-menu__whatsapp"
          >
            <span>Join WhatsApp</span>
            <span className="mobile-menu__whatsapp-icon">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.28-1.38a9.9 9.9 0 0 0 4.76 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.06c-1.5 0-2.96-.4-4.23-1.16l-.3-.18-3.14.82.84-3.06-.2-.32a8.18 8.18 0 0 1-1.26-4.35c0-4.52 3.68-8.2 8.2-8.2 4.51 0 8.18 3.68 8.18 8.2 0 4.52-3.67 8.25-8.09 8.25Zm4.5-6.14c-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.24-.63.8-.78.97-.14.16-.28.18-.53.06-.24-.12-1.02-.38-1.95-1.2-.72-.64-1.2-1.44-1.34-1.68-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.19.87 2.34 1 2.5.12.16 1.71 2.61 4.14 3.66.58.25 1.03.4 1.38.51.58.18 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.46-.28Z"/>
              </svg>
            </span>
          </a>
        </li>
      </ul>
    </>
  );
};

export default Navbar;
