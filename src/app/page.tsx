import { IconButton } from "../components/atoms/IconButton";
import { ProductCard, type Product } from "../components/molecules/ProductCard";
import styles from "./page.module.css";

const products: Product[] = [
  {
    name: "Éclat de rose",
    category: "Eau de parfum",
    price: "68 €",
    image: "https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Nuit blanche",
    category: "Extrait de parfum",
    price: "92 €",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Santal 27",
    category: "Eau de parfum",
    price: "74 €",
    image: "https://images.unsplash.com/photo-1615634260167-c8cdede054de?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Fleur d’iris",
    category: "Eau de parfum",
    price: "64 €",
    image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <IconButton label="Ouvrir le menu" aria-expanded="false">
          <span className={styles.menuIcon} aria-hidden="true">
            <span />
            <span />
          </span>
        </IconButton>
        <p className={styles.brand}>MATELOR</p>
        <IconButton label="Voir le panier">
          <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.bagIcon}>
            <path d="M6.5 8.5h11l1 11h-13l1-11Z" />
            <path d="M9 8.5V6.8a3 3 0 0 1 6 0v1.7" />
          </svg>
        </IconButton>
      </header>

      <main className={styles.catalog}>
        <section className={styles.heading} aria-labelledby="catalog-title">
          <p className={styles.eyebrow}>Collection 2026</p>
          <h1 id="catalog-title">Nos parfums</h1>
        </section>

        <section className={styles.productGrid} aria-label="Catalogue des parfums">
          {products.map((product) => (
            <ProductCard key={product.name} product={product} />
          ))}
        </section>
      </main>
    </div>
  );
}
