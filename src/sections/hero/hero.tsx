import "./hero.css";
import { Link } from 'react-router-dom'
import model from '../../../media/model-frame.png'
import handbag_1 from "../../../media/hero_bag-1.png"
import handbag_2 from "../../../media/hero_bag-2.png"

import truck from "../../assets/icons/hero-strip/delivery-truck.png"
import card from "../../assets/icons/hero-strip/secure-payment.png"
import whatsapp from "../../assets/icons/hero-strip/whatsapp-logo.png"
import location from "../../assets/icons/hero-strip/location-pin.png"

const Hero = () => (
  <section className="hero-section section" id="hero">
    <div className="category-tags" id="category-tag-strip">
      <div className="category-tag" id="tag-1">
        <img src={truck} alt="delivery truck" />
        Delivered via Paxi
      </div>
      <div className="category-tag" id="tag-2">
        <img src={card} alt="secure payment card"/>
        Secure Ordering</div>
      <div className="category-tag" id="tag-3">
        <img src={whatsapp} alt="whatsapp logo"/>
        whatsapp Support</div>
      <div className="category-tag" id="tag-4">
        <img src={location} alt="location logo"/>
        Based in Durban</div>
    </div>
    <div className="main-hero">
      <div className="hero-text-content" id="left-hero">
        <div className="hero-eyebrow">
          <span>BLOOM</span>
          <span className="hero-eyebrow__rule" aria-hidden="true" />
        </div>
        <h1 className="hero-title" id="hero-title-text">Everyday Style, <span><i>Handbags</i></span></h1>
        <p className="title-subheading" id="title-subheading">Handbags designed to elevate your daily wardrobe.</p>
        <div className="cta-buttons">
          <Link to="/shop" className="hero-btn">Shop Now</Link>
          <a href="https://chat.whatsapp.com/D8UaUo3Vsl-OABlfxbax9un?mode=gi_t" target="_blank" rel="noopener noreferrer">
            <button className="hero-btn supplier-btn">Become a Supplier</button>
          </a>
        </div>
      </div>

      {/* Right side of the hero section */}
      <div className="hero-image-content" id="right-hero">
        <div className="handbag-model">
          <img src={model} alt="handbag-model-carrying-a-black-handbag" />
        </div>
        <div className="handbag-display">
          <img id="hero-bag-1" className="hero-handbag" src={handbag_1} alt="handbag on display" />
          <img id="hero-bag-2" className="hero-handbag" src={handbag_2} alt="second handbag on display" />
        </div>
      </div>
    </div>
    <div className="handbag-stip-name"></div>
  </section >
)

export default Hero;
