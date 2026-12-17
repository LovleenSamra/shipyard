import Link from "next/link";
import type { Product } from "../data/products";
export default function ProductCard({ product, isFavorite, onToggleFavorite }: { product: Product; isFavorite: boolean; onToggleFavorite: () => void; }) {
  return <article className="card">
    <Link href={`/products/${product.id}`} className="card-link">
      <div className="card-art" style={{ background: product.accent }}><span className="card-emoji" aria-hidden="true">{product.emoji}</span></div>
      <div className="card-body"><span className="card-category">{product.category}</span><h3 className="card-name">{product.name}</h3><p className="card-tagline">{product.tagline}</p><span className="card-price">${product.price}</span></div>
    </Link>
    <button type="button" className={isFavorite ? "favorite-button active" : "favorite-button"} aria-label={isFavorite ? `Remove ${product.name} from saved products` : `Save ${product.name}`} aria-pressed={isFavorite} onClick={onToggleFavorite}>{isFavorite ? "♥ Saved" : "♡ Save"}</button>
  </article>;
}