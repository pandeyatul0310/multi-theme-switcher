import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { fetchProducts } from '../../utils/api';
import { Product } from '../../types';
import styles from './HomePage.module.css';

export const HomePage: React.FC = () => {
  const { currentTheme } = useTheme();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const fetchedProducts = await fetchProducts(6);
        setProducts(fetchedProducts);
      } catch (err) {
        setError('Failed to load products. Please try again later.');
        console.error('Error loading products:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const getPageClass = () => {
    return `${styles.homePage} ${styles[currentTheme]}`;
  };

  const getLayoutClass = () => {
    return currentTheme === 'theme2' ? styles.layoutSidebar : styles.layoutStandard;
  };

  return (
    <div className={getPageClass()}>
      <div className={getLayoutClass()}>
        {currentTheme === 'theme2' && (
          <aside className={styles.sidebar}>
            <div className={styles.sidebarContent}>
              <h3>Categories</h3>
              <ul className={styles.categoryList}>
                <li className={styles.categoryItem}>Electronics</li>
                <li className={styles.categoryItem}>Men's Clothing</li>
                <li className={styles.categoryItem}>Women's Clothing</li>
                <li className={styles.categoryItem}>Jewelry</li>
              </ul>
              
              <div className={styles.sidebarStats}>
                <h4>Store Stats</h4>
                <div className={styles.statItem}>
                  <span className={styles.statNumber}>1000+</span>
                  <span className={styles.statLabel}>Products</span>
                </div>
                <div className={styles.statItem}>
                  <span className={styles.statNumber}>50k+</span>
                  <span className={styles.statLabel}>Customers</span>
                </div>
              </div>
            </div>
          </aside>
        )}
        
        <main className={styles.mainContent}>
          <section className={styles.heroSection}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>
                Welcome to Our Amazing Store
              </h1>
              <p className={styles.heroDescription}>
                Discover incredible products with our revolutionary theme switcher. 
                Experience different layouts, colors, and styles that adapt to your preferences. 
                Shop with confidence and style!
              </p>
              <div className={styles.heroActions}>
                <button className={styles.ctaButton}>
                  Start Shopping
                </button>
                <button className={styles.secondaryButton}>
                  Learn More
                </button>
              </div>
            </div>
            
            {currentTheme === 'theme3' && (
              <div className={styles.heroDecoration}>
                <div className={styles.decorationCircle}></div>
                <div className={styles.decorationTriangle}></div>
                <div className={styles.decorationSquare}></div>
              </div>
            )}
          </section>

          <section className={styles.featuresSection}>
            <div className={styles.featuresGrid}>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>🎨</div>
                <h3>Multiple Themes</h3>
                <p>Switch between beautiful themes instantly</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>📱</div>
                <h3>Responsive Design</h3>
                <p>Perfect experience on all devices</p>
              </div>
              <div className={styles.featureCard}>
                <div className={styles.featureIcon}>⚡</div>
                <h3>Fast Loading</h3>
                <p>Optimized performance for quick browsing</p>
              </div>
            </div>
          </section>

          <section className={styles.productsSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>Featured Products</h2>
              <p className={styles.sectionSubtitle}>
                Handpicked items just for you
              </p>
            </div>
            
            {loading && (
              <div className={styles.loadingContainer}>
                <div className={styles.loadingSpinner}></div>
                <p>Loading amazing products...</p>
              </div>
            )}
            
            {error && (
              <div className={styles.errorContainer}>
                <p className={styles.errorText}>{error}</p>
                <button 
                  className={styles.retryButton}
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </button>
              </div>
            )}
            
            {!loading && !error && products.length > 0 && (
              <div className={styles.productsGrid}>
                {products.map((product, index) => (
                  <div 
                    key={product.id} 
                    className={styles.productWrapper}
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};