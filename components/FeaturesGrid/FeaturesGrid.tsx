import { Shield, Database, Zap } from 'lucide-react'
import styles from './FeaturesGrid.module.css'

const FeaturesGrid = () => {
  return (
    <div className={styles.featuresGrid}>
    <div className={styles.featureCard}>
      <div className={styles.featureIconWrapper}>
        <Shield className={styles.featureIcon} />
      </div>
      <h3 className={styles.featureTitle}>JWT Authentication</h3>
      <p className={styles.featureDescription}>
        Secure token-based authentication with 30-minute expiration
      </p>
    </div>

    <div className={styles.featureCard}>
      <div className={styles.featureIconWrapper}>
        <Database className={styles.featureIcon} />
      </div>
      <h3 className={styles.featureTitle}>File-Based Data</h3>
      <p className={styles.featureDescription}>
        Exhibition data stored in JSON files for easy management
      </p>
    </div>

    <div className={styles.featureCard}>
      <div className={styles.featureIconWrapper}>
        <Zap className={styles.featureIcon} />
      </div>
      <h3 className={styles.featureTitle}>TypeScript Support</h3>
      <p className={styles.featureDescription}>
        Fully typed API with comprehensive type definitions
      </p>
    </div>
  </div>
  )
}

export default FeaturesGrid