import './news-letter.css'
import { BUSINESS } from '../../config/site'
// import whatsappLogo from '../../assets/icons/whatsapp.png'

const NewsLetter= () =>(
  <section className="news_letter">
    <h2 className="news_letter-title">Never Miss a Drop</h2>
    <p className="news_letter-description">New arrivals, exclusive offers and styling inspiration — straight to your inbox.</p>
    <a
      className="news_letter-btn"
      href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent("Hi Bloom! I'd like to join your WhatsApp updates for new arrivals and offers.")}`}
      target="_blank"
      rel="noopener noreferrer"
    >
      Join Whatsapp
      {/* <img src={whatsappLogo}/> */}
    </a>
    <p className="small-text">Instant access · Free to join</p>

  </section>
)

export default NewsLetter;
