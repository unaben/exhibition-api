import Link from "next/link";
import { Code, ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.iconWrapper}>
        <Code className={styles.heroIcon} />
      </div>

      <h1 className={styles.title}>Exhibition API</h1>

      <p className={styles.subtitle}>
        A powerful Next.js TypeScript API for managing exhibition data with JWT
        authentication
      </p>

      <Link href="/api-documentation" className={styles.ctaButton}>
        <span>Explore API Documentation</span>
        <ArrowRight className={styles.ctaIcon} />
      </Link>
    </div>
  );
};

export default Hero;
