import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import { Product } from '../../types';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { currentTheme } = useTheme();

  return (
    <div className={`${styles.productCard} ${styles[currentTheme]} theme-transition`}>
      <div className={styles.productImage}>
        <img 
          src={product.image} 
          alt={product.title}
          loading="lazy"
        />
      </div>
      <div className={styles.productInfo}>
        <h3 className={styles.productTitle} title={product.title}>
          {product.title}
        </h3>
        <p className={styles.productPrice}>
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
};