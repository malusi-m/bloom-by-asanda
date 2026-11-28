import "./featured-products.css";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../../components/product-card/product-card"
import QuickViewModal from "../../components/quick-view-modal/quick-view-modal"
import { products, categoryLabels, type Product, type ProductCategory } from "../../data/products"
import { useCart } from "../../context/cart-context"

const FEATURED_TABS = categoryLabels.filter((c) => c.key !== 'sale');

const FeaturedProducts = () => {
  const { addToCart } = useCart();
  const [activeTab, setActiveTab] = useState<'all' | ProductCategory>('all');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const visibleProducts = useMemo(() => {
    const filtered =
      activeTab === 'all'
        ? products
        : products.filter((p) => p.category.includes(activeTab));
    return filtered.slice(0, 4);
  }, [activeTab]);

  return (
    <section className="featured-products section" id="featured-collection">
      <div className="featured-products__header" id="featured-products-header">
        <div className="featured-products__title__wrapper">
          <h6 className="featured-products__tag">SHOP IN STYLE</h6>
          <h2 className="featured-products__title" id="featured-products-title">Find your <i>signature</i> bag</h2>
        </div>
        <div className="featured-products__button_wrapper">
          <Link className="featured-products__view-all" id="featured-products-view-all" to="/shop">View All</Link>
        </div>
      </div>

      <div className="featured-products__display">
        <nav className="featured-products__tabs" id="featured-products-tabs">
          {FEATURED_TABS.map((tab) => (
            <button
              key={tab.key}
              className={`featured-products__tab ${activeTab === tab.key ? 'active' : ''}`}
              id={`${tab.key}-tab`}
              onClick={() => setActiveTab(tab.key)}
            >
              {tab.label.toUpperCase()}
            </button>
          ))}
        </nav>
        <div className="featured-products__grid" id="featured-products-grid">
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={(p, color) => addToCart({ id: p.id, name: p.name, price: p.price, image: p.image, color })}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      </div>

      <QuickViewModal
        key={quickViewProduct?.id ?? 'closed'}
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, qty, color) => {
          addToCart({ id: product.id, name: product.name, price: product.price, image: product.image, color }, qty);
          setQuickViewProduct(null);
        }}
      />
    </section>
  );
};

export default FeaturedProducts;
