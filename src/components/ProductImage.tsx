import type { Product } from '../types';

interface ProductImageProps {
  product: Product;
  size?: number;
}

export default function ProductImage({ product, size = 64 }: ProductImageProps) {
  return (
    <div
      className="product-image"
      style={{ background: product.accent, width: size, height: size, fontSize: size * 0.5 }}
      role="img"
      aria-label={product.name}
    >
      {product.emoji}
    </div>
  );
}
