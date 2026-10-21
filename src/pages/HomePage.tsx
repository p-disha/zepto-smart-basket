import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import type { Category } from '../types';
import CategoryShortcuts from '../components/CategoryShortcuts';
import ProductCard from '../components/ProductCard';
import RecommendationShelf from '../components/RecommendationShelf';
import ReplenishmentCard from '../components/ReplenishmentCard';

interface HomePageProps {
  search: string;
}

export default function HomePage({ search }: HomePageProps) {
  const [category, setCategory] = useState<Category | null>(null);

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = category === null || product.category === category;
      const matchesSearch = term === '' || product.name.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <main className="home-page">
      <CategoryShortcuts active={category} onSelect={setCategory} />

      <ReplenishmentCard />

      <section className="product-grid-section" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading">{category ?? 'All products'}</h2>
        {filteredProducts.length === 0 ? (
          <p className="empty-state">No products match your search.</p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard product={product} key={product.id} />
            ))}
          </div>
        )}
      </section>

      <RecommendationShelf />
    </main>
  );
}
