import Hero from '../../sections/hero/hero'
import Process from '../../sections/process/process'
import FeaturedProducts from '../../sections/featured-products/featured-products'
import About from '../../sections/about/about'
import Resellers from '../../sections/resellers/reselleres'
import Accordion from '../../sections/faq/faq'
import NewsLetter from '../../sections/news-letter/news-letter'
import Seo from '../../components/seo/seo'
import { DEFAULT_DESCRIPTION, DEFAULT_KEYWORDS } from '../../config/site'
import { organizationJsonLd, websiteJsonLd } from '../../lib/structured-data'




const Home = () => (
  <>
    <Seo
      title="Bloom by Asanda | Handbags Online in Durban, South Africa"
      description={DEFAULT_DESCRIPTION}
      path="/"
      keywords={DEFAULT_KEYWORDS}
      jsonLd={[organizationJsonLd(), websiteJsonLd()]}
    />
    <Hero />
    <FeaturedProducts />
    <Process />
    <About />
    <Resellers />
    <Accordion />
    <NewsLetter />
  </>
)

export default Home
