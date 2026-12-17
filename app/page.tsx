import Catalog from "./components/Catalog";
import { products } from "./data/products";

export default function HomePage() {
  return <main className="container">
    <header className="hero">
      <p className="eyebrow">THE EVERYDAY GEAR STORE</p>
      <h1 className="hero-title">ShipYard</h1>
      <p className="hero-sub">Gear for people who build, run, and explore.</p>
    </header>
    <Catalog products={products} />
  </main>;
}