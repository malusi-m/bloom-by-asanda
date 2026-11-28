import './footer.css'
import { Link } from 'react-router-dom'
import { BUSINESS } from '../../config/site'

const Footer = () =>{
  const year = new Date().getFullYear();

  return(
  <footer className="footer">
    <div className="footer_section-top">
      {/* website description */}
      <div className="footer_section-info">
        <h3 className="logo">Bloom</h3>
        <p className="footer_section-description">
          Handbags designed to elevate your daily wardrobe
        </p>
        <div className="social-links">
          {/* 3 social-links (facebook, instagram, whatsapp) */}
        </div>
      </div>

      { /* links */ }
      <div className="footer_section-links">
        <nav className="footer-column customer-care">
           <ul className="footer-links">
            <h4 className="footer-link footer-link-title"><Link to="/#faq-section">Customer Care</Link></h4>
            <li className="footer-link"><Link to="/#faq-section">How to Order</Link></li>
            <li className="footer-link"><Link to="/#faq-section">Delivery Information</Link></li>
            <li className="footer-link"><Link to="/#faq-section">Returns & Exchanges</Link></li>
            <li className="footer-link"><Link to="/#faq-section">Payment Methods</Link></li>
            <li className="footer-link"><Link to="/#faq-section">FAQs</Link></li>
            <li className="footer-link"><Link to="/contact">Contact Us</Link></li>
          </ul>
        </nav>

        <nav className="footer-column about">
           <ul className="footer-links">
            <h4 className="footer-link footer-link-title"><Link to="/about">About</Link></h4>
            <li className="footer-link"><Link to="/about">Our Story</Link></li>
            <li className="footer-link"><Link to="/about#about-values">Why Bloom</Link></li>
            <li className="footer-link">
              <a href="https://chat.whatsapp.com/D8UaUo3Vsl-OABlfxbax9un?mode=gi_t" target="_blank" rel="noopener noreferrer">Become a Reseller</a>
            </li>
          </ul>
        </nav>

        <nav className="footer-column contact">
           <ul className="footer-links">
              <h4 className="footer-link footer-link-title"><Link to="/contact">Contact</Link></h4>
              <li className="footer-link">
                <a href={`https://wa.me/${BUSINESS.whatsappNumber}`} target="_blank" rel="noopener noreferrer">Whatsapp Us</a>
              </li>
              <li className="footer-link"><a href={`tel:${BUSINESS.whatsappIntl}`}>+(27) 750 443 440</a></li>
              <li className="footer-link"><a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
              <li className="footer-link"><span>{BUSINESS.addressLocality}, South Africa</span></li>
            </ul>
        </nav>


      </div>
    </div>
    <div className="footer_section-bottom">
      <p className="footer-copyright">&#169; Bloombyasanda {year}</p>
    </div>

  </footer>
  )
}

export default Footer;
