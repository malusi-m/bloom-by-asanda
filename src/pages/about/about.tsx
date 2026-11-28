import { Link } from 'react-router-dom';
import './about.css';
import Seo from '../../components/seo/seo';
import { breadcrumbJsonLd } from '../../lib/structured-data';
import { BUSINESS } from '../../config/site';

import aboutImage from '../../assets/about/about-image.png';
import collectionImage from '../../assets/resellers/resellers-bag.png';
import handbagIcon from '../../assets/icons/handbag.png';
import conversationIcon from '../../assets/icons/conversation.png';
import truckIcon from '../../assets/icons/truck.png';
import creditCardIcon from '../../assets/icons/credit-card.png';

const RESELLERS_GROUP_URL = 'https://chat.whatsapp.com/D8UaUo3Vsl-OABlfxbax9un?mode=gi_t';

const VALUES = [
  {
    icon: handbagIcon,
    title: 'Handpicked, Not Mass-Stocked',
    description:
      'Every bag in the collection is chosen one at a time for how it looks, holds up and feels day to day — not bulk-ordered to fill a catalogue.',
  },
  {
    icon: conversationIcon,
    title: 'A Real Reply, Not a Chatbot',
    description:
      'No checkout maze. Message us on WhatsApp and an actual person helps you pick colours, confirm stock and get your order moving.',
  },
  {
    icon: truckIcon,
    title: 'Delivered Nationwide',
    description:
      'Once payment is confirmed, your order ships via Paxi straight to your nearest PEP store — trackable, and wherever in South Africa you are.',
  },
  {
    icon: creditCardIcon,
    title: 'Simple, Transparent EFT',
    description:
      'One payment method, confirmed directly with you before your bag is reserved. No surprise fees buried at checkout.',
  },
];

const About = () => (
  <>
    <Seo
      title="About Us"
      description="The story behind Bloom by Asanda — a Durban-based handbag boutique built on handpicked pieces, direct WhatsApp service, and nationwide delivery across South Africa."
      path="/about"
      jsonLd={breadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ])}
    />

    <section className="about-banner">
      <nav className="about-banner__crumb" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <span aria-current="page">About</span>
      </nav>
      <h1 className="about-banner__title">
        The story behind <i>Bloom</i>
      </h1>
      <p className="about-banner__subtitle">
        A handbag boutique built from Durban, sold over WhatsApp, and delivered to every
        corner of South Africa — here's how it came together, and what we still believe in.
      </p>
    </section>

    <section className="about-story" id="our-story">
      <div
        className="about-story__image"
        style={{ backgroundImage: `url(${aboutImage})` }}
        role="img"
        aria-label="Model carrying a Bloom handbag"
      />
      <div className="about-story__content">
        <header className="about-story__header">
          <span className="small-text">Our Story</span>
          <div className="underline" />
        </header>

        <h2 className="about-story__title">Crafted with purpose</h2>

        <div className="about-story__text">
          <p>
            Bloom started in Durban in April 2026 with a simple frustration: good handbags
            were either priced like a small investment, or shipped from overseas with a
            three-week wait attached. We wanted a third option — structured, well-made bags,
            sourced and priced for real life, without the runaround.
          </p>
          <p>
            So instead of building a warehouse full of stock and a generic online catalogue,
            we kept it small on purpose. Every tote, crossbody and mini bag is chosen
            individually for its construction, its finish and how it'll actually hold up —
            not because it filled a slot in a spreadsheet.
          </p>
          <p>
            That same instinct shaped how we sell, too. There's no faceless checkout flow
            here — just a WhatsApp chat with someone who'll help you pick a colour, confirm
            what's in stock, and get your bag on its way to you, anywhere in South Africa.
          </p>
        </div>

        <blockquote className="about-story__note">
          <p>
            "Bloom isn't trying to be everything. It's trying to be the boutique I always
            wished I could shop from — good bags, straight answers, no waiting around."
          </p>
          <cite>— Asanda, Founder</cite>
        </blockquote>

        <div className="about-story__actions">
          <Link to="/shop" className="about-story__btn">
            Explore the Collection
          </Link>
        </div>
      </div>
    </section>

    <section className="about-values" id="about-values">
      <div className="about-values__header">
        <span className="small-text">Why Bloom</span>
        <h2 className="about-values__title">
          What you get, <i>every time</i>
        </h2>
      </div>

      <div className="about-values__grid">
        {VALUES.map((value) => (
          <div className="about-values__card" key={value.title}>
            <img src={value.icon} alt="" className="about-values__icon" />
            <h3 className="about-values__card-title">{value.title}</h3>
            <p className="about-values__card-text">{value.description}</p>
          </div>
        ))}
      </div>
    </section>

    <section className="about-visual">
      <img
        src={collectionImage}
        alt="A curated selection of Bloom handbags in tan, cream and grey"
        className="about-visual__image"
      />
      <p className="about-visual__caption">
        From structured totes to top-handle satchels — every colourway is chosen the same
        way: by hand, not by algorithm.
      </p>
    </section>

    <section className="about-cta">
      <h2 className="about-cta__title">
        Ready to find your <i>signature bag</i>?
      </h2>
      <p className="about-cta__subtitle">
        Browse the full collection online, or message us on WhatsApp if you'd rather talk it
        through first — including stocking Bloom bags in your own store.
      </p>
      <div className="about-cta__buttons">
        <Link to="/shop" className="about-cta__btn about-cta__btn--primary">
          Shop the Collection
        </Link>
        <a
          href={RESELLERS_GROUP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="about-cta__btn about-cta__btn--secondary"
        >
          Become a Reseller
        </a>
      </div>
      <p className="about-cta__footnote">
        Prefer to chat first?{' '}
        <a href={`https://wa.me/${BUSINESS.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
          Message us on WhatsApp
        </a>
        .
      </p>
    </section>
  </>
);

export default About;
