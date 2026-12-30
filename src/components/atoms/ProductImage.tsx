import Image from "next/image";
import styles from "../../app/page.module.css";

type ProductImageProps = {
  src: string;
  alt: string;
};

export function ProductImage({ src, alt }: ProductImageProps) {
  return (
    <div className={styles.productImageWrap}>
      <Image
        className={styles.productImage}
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 600px) 45vw, 34vw"
        unoptimized
      />
    </div>
  );
}
