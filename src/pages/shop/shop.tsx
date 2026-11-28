import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import './shop.css';
import ProductCard from '../../components/product-card/product-card';
import QuickViewModal from '../../components/quick-view-modal/quick-view-modal';
import Seo from '../../components/seo/seo';
import { breadcrumbJsonLd, productListJsonLd } from '../../lib/structured-data';
import { products, categoryLabels, type Product, type ProductCategory } from '../../data/products';
import { useCart } from '../../context/cart-context';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const SORT_OPTIONS: { key: SortOption; label: string }[] = [
  { key: 'featured', label: 'Featured' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
];

// Category-specific copy for <title>/description so filtered views target
// their own long-tail search terms (e.g. "tote bags Durban") rather than
// all sharing one generic Shop title.
const CATEGORY_SEO: Record<'all' | ProductCategory, { title: string; description: string }> = {
  all: {
    title: 'Shop All Handbags Online | Bloom by Asanda Durban',
    description:
      'Browse the full Bloom handbag collection online — totes, crossbody bags, mini bags and clutches, delivered nationwide across South Africa from our Durban studio.',
  },
  tote: {
    title: 'Tote Bags Online | Bloom by Asanda Durban',
    description:
      'Shop structured and quilted tote bags online from Bloom, a Durban-based handbag boutique. Nationwide delivery across South Africa, order easily via WhatsApp.',
  },
  crossbody: {
    title: 'Crossbody Bags Online | Bloom by Asanda Durban',
    description:
      'Shop crossbody and shoulder bags online from Bloom, based in Durban, South Africa, with nationwide delivery and WhatsApp ordering.',
  },
  mini: {
    title: 'Mini Bags Online | Bloom by Asanda Durban',
    description:
      'Shop mini and box bags online from Bloom, a Durban handbag boutique, with nationwide delivery across South Africa.',
  },
  clutch: {
    title: 'Clutch Bags Online | Bloom by Asanda Durban',
    description:
      'Shop evening clutches online from Bloom, a Durban-based handbag boutique, delivered nationwide across South Africa.',
  },
  sale: {
    title: 'Handbags on Sale Online | Bloom by Asanda Durban',
    description:
      'Shop discounted handbags online from Bloom in Durban — limited-time prices on totes, crossbody bags and clutches, with nationwide delivery across South Africa.',
  },
};

const Shop = () => {
  const { addToCart } = useCart();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<'all' | ProductCategory>('all');
  const [sort, setSort] = useState<SortOption>('featured');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Support links like /shop?category=sale or /shop?category=new coming from the navbar
  useEffect(() => {
    const category = searchParams.get('category');
    if (category === 'sale') {
      setActiveTab('sale');
    } else if (category === 'new') {
      setActiveTab('all');
    }
  }, [searchParams]);

  const handleTabChange = (tab: 'all' | ProductCategory) => {
    setActiveTab(tab);
    setSearchParams(tab === 'all' ? {} : { category: tab });
  };

  const isNewOnly = searchParams.get('category') === 'new';

  const visibleProducts = useMemo(() => {
    let filtered =
      activeTab === 'all' ? products : products.filter((p) => p.category.includes(activeTab));

    if (isNewOnly) {
      filtered = filtered.filter((p) => p.badge === 'New');
    }

    const sorted = [...filtered];
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      default:
        break;
    }
    return sorted;
  }, [activeTab, sort, isNewOnly]);

  const activeSeo = CATEGORY_SEO[activeTab];

  return (
    <>
      <Seo
        title={activeSeo.title}
        description={activeSeo.description}
        path={activeTab === 'all' ? '/shop' : `/shop?category=${activeTab}`}
        jsonLd={[
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Shop', path: '/shop' },
          ]),
          productListJsonLd(visibleProducts),
        ]}
      />

      <section className="shop-banner">
        <nav className="shop-banner__crumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link> / <span aria-current="page">Shop</span>
        </nav>
        <h1 className="shop-banner__title">
          Find your <i>signature</i> bag
        </h1>
        <p className="shop-banner__subtitle">
          Handbags, curated for every occasion — from everyday totes to
          statement clutches. Based in Durban, delivered nationwide across South Africa.
        </p>
      </section>

      <section className="shop-page">
        <div className="shop-page__toolbar">
          <nav className="shop-page__tabs">
            {categoryLabels.map((tab) => (
              <button
                key={tab.key}
                className={`shop-page__tab ${activeTab === tab.key ? 'active' : ''}`}
                onClick={() => handleTabChange(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="shop-page__sort">
            <label htmlFor="sort-select">Sort by</label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <p className="shop-page__count">{visibleProducts.length} products</p>

        {visibleProducts.length === 0 ? (
          <div className="shop-page__empty">
            <p>No handbags match your filters right now.</p>
            <button
              type="button"
              className="shop-page__empty-reset"
              onClick={() => handleTabChange('all')}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="shop-page__grid">
            {visibleProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(p, color) => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image, color })}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}
      </section>

      <QuickViewModal
        key={quickViewProduct?.id ?? 'closed'}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, qty, color) => {
          addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, color }, qty);
          setQuickViewProduct(null);
        }}
      />
    </>
  );
};

export default Shop;
