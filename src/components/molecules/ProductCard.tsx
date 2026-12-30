import { ProductImage } from "../atoms/ProductImage";
import styles from "../../app/page.module.css";

export type Product = {
  name: string;
  category: string;
  price: string;
  image: string;
};

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className={styles.productCard}>
      <ProductImage src={product.image} alt={`${product.name}, parfum ${product.category}`} />
      <div className={styles.productInfo}>
        <div>
          <h2 className={styles.productName}>{product.name}</h2>
          <p className={styles.productCategory}>{product.category}</p>
        </div>
        <p className={styles.productPrice}>{product.price}</p>
      </div>
    </article>
  );
}
