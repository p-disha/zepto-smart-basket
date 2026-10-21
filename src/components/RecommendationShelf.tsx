import { RECOMMENDATIONS, PRODUCT_MAP } from '../data/catalog';
import ProductCard from './ProductCard';

export default function RecommendationShelf() {
  return (
    <section className="shelf" aria-labelledby="recommendation-heading">
      <div className="shelf__header">
        <h2 id="recommendation-heading">Often bought with your usuals</h2>
        <p className="shelf__subtitle">
          Based on mock purchase-history patterns for this demo — not your real order history.
        </p>
      </div>
      <div className="shelf__scroll">
        {RECOMMENDATIONS.map((rec) => {
          const product = PRODUCT_MAP[rec.productId];
          if (!product) return null;
          return (
            <div className="shelf__item" key={rec.productId}>
              <ProductCard product={product} reason={rec.reason} compact />
            </div>
          );
        })}
      </div>
    </section>
  );
}
