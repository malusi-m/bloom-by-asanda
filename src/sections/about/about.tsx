import './about.css'
import { Link } from 'react-router-dom'

const About = () => (
  <section className='about_section' id='about'>
    <div className='about_section-left'>
      <header className='about_section-left-header'>
        <h6 className='small-text'>Our Story</h6>
        <div className='underline'></div>
      </header>
      <article className='about_section-left-article'>
        <h2 className='about_section-left-title'>Crafted with purpose</h2>
        <div className='about_section-left-text-content'>
          <p className='about_section-text'>Born in Durban in April 2026, Bloom started with a single belief — every woman deserves to carry something beautiful. We hand-pick every handbag ourselves and sell it the same way you'd buy from a friend: a WhatsApp message, a straight answer, and delivery to your door.</p>
          <br />
          <p className='about_section-text'>From structured totes to delicate mini bags, every piece in our collection is chosen for quality, style, and longevity — whether you're shopping for yourself or building a boutique business.</p>
        </div>
        <div className='about_section-left-buttons'>
          <Link to='/about' className='about_section-left-button'>Read Our Full Story</Link>
          <Link to='/shop' className='about_section-left-button about_section-left-button--ghost'>Explore Our Collection</Link>
        </div>
      </article>
    </div>
    <div className='about_section-right'></div>

  </section>
)

export default About;
