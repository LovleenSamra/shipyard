"use client";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";
import type { Product } from "../data/products";

const FAVORITES_KEY = "shipyard.favorites.v1";
export default function Catalog({ products }: { products: Product[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [favoritesLoaded, setFavoritesLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every((item) => typeof item === "string")) setFavorites(parsed);
      }
    } catch (error) { console.error("Could not load favorites:", error); }
    setFavoritesLoaded(true);
  }, []);
  useEffect(() => {
    if (!favoritesLoaded) return;
    try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites)); }
    catch (error) { console.error("Could not save favorites:", error); }
  }, [favorites, favoritesLoaded]);

  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.category)))], [products]);
  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = products.filter((p) =>
      (p.name.toLowerCase().includes(term) || p.tagline.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)) &&
      (category === "All" || p.category === category) &&
      (!favoritesOnly || favorites.includes(p.id))
    );
    if (sort === "price-low") return [...filtered].sort((a,b) => a.price-b.price);
    if (sort === "price-high") return [...filtered].sort((a,b) => b.price-a.price);
    if (sort === "name") return [...filtered].sort((a,b) => a.name.localeCompare(b.name));
    return filtered;
  }, [products, query, category, sort, favorites, favoritesOnly]);

  function toggleFavorite(id: string) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  return <section aria-label="Product catalogue">
    <div className="catalog-toolbar">
      <label><span>Search products</span><input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Try sneakers, audio, watch..." /></label>
      <label><span>Category</span><select value={category} onChange={(e) => setCategory(e.target.value)}>{categories.map((item) => <option key={item}>{item}</option>)}</select></label>
      <label><span>Sort by</span><select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="featured">Featured</option><option value="price-low">Price: low to high</option>
        <option value="price-high">Price: high to low</option><option value="name">Name: A to Z</option>
      </select></label>
    </div>
    <div className="section-head">
      <div><h2 className="section-title">All products</h2><p className="section-count" aria-live="polite">Showing {visibleProducts.length} of {products.length} products</p></div>
      <button className={favoritesOnly ? "favorites-toggle selected" : "favorites-toggle"} type="button" aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly((v) => !v)}>♥ {favoritesOnly ? "Showing saved" : `Saved (${favorites.length})`}</button>
    </div>
    {visibleProducts.length ? <div className="grid">{visibleProducts.map((product) =>
      <ProductCard key={product.id} product={product} isFavorite={favorites.includes(product.id)} onToggleFavorite={() => toggleFavorite(product.id)} />
    )}</div> : <div className="empty-state"><h3>No products found</h3><p>Try another search or clear your filters.</p><button type="button" onClick={() => {setQuery("");setCategory("All");setFavoritesOnly(false);}}>Clear filters</button></div>}
  </section>;
}