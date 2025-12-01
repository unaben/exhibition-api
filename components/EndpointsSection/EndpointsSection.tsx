import styles from './EndpointsSection.module.css'

const EndpointsSection = () => {
  return (
    <div className={styles.endpointsSection}>
          <h2 className={styles.endpointsTitle}>Available Endpoints</h2>
          
          <div className={styles.endpointCard}>
            <div className={styles.endpointBadge}>POST</div>
            <code className={styles.endpointPath}>/api/v1/exhibition/auth</code>
            <p className={styles.endpointDesc}>Authenticate and receive JWT token</p>
          </div>

          <div className={styles.endpointCard}>
            <div className={`${styles.endpointBadge} ${styles.endpointBadgeGet}`}>GET</div>
            <code className={styles.endpointPath}>/api/v1/exhibition</code>
            <p className={styles.endpointDesc}>Fetch all exhibition data (requires JWT)</p>
          </div>
        </div>
  )
}

export default EndpointsSection