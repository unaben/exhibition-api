import React from "react";
import styles from "./SetupInstructions.module.css";

export const SetupInstructions: React.FC = () => {
  return (
    <div className={styles.setupCard}>
      <h2 className={styles.setupTitle}>Setup Instructions</h2>
      <div className={styles.setupContent}>
        <p className={styles.setupIntro}>
          This is a demo interface. To set up the actual Next.js API:
        </p>
        <ol className={styles.setupList}>
          <li className={styles.setupItem}>
            Install dependencies:&nbsp;
            <code className={styles.codeInline}>npm install jsonwebtoken</code>
          </li>
          <li className={styles.setupItem}>
            Create <code className={styles.codeInline}>.env.local</code> with
            JWT_SECRET
          </li>
          <li className={styles.setupItem}>
            Add API routes to your Next.js project (see code below)
          </li>
          <li className={styles.setupItem}>
            Create&nbsp;
            <code className={styles.codeInline}>data/exhibitions.json</code>&nbsp;
            with exhibition data
          </li>
        </ol>
      </div>
    </div>
  );
};
