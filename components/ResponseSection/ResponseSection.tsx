import React from "react";
import { Copy } from "lucide-react";
import { ExhibitionDataDisplay } from "../ExhibitionDataDisplay/ExhibitionDataDisplay";
import styles from "./ResponseSection.module.css";

interface ResponseSectionProps {
  getResult: string;
  onCopy: (text: string) => void;
}

export const ResponseSection: React.FC<ResponseSectionProps> = ({
  getResult,
  onCopy,
}) => {
  if (!getResult) return null;

  const getExhibitionCount = () => {
    try {
      const data = JSON.parse(getResult);
      if (data.data && Array.isArray(data.data)) {
        return (
          <span className={styles.exhibitionCount}>
            ({data.data.length} exhibitions)
          </span>
        );
      }
    } catch (e) {
      console.error((e as Error).message);
    }
    return null;
  };

  return (
    <div className={styles.responseCard}>
      <div className={styles.responseHeader}>
        <h2 className={styles.responseTitle}>
          Exhibition Data Response
          {getExhibitionCount()}
        </h2>
        <button onClick={() => onCopy(getResult)} className={styles.copyButton}>
          <Copy className={styles.copyIcon} />
          <span className={styles.copyText}>Copy All</span>
        </button>
      </div>
      <div className={styles.responseContent}>
        <ExhibitionDataDisplay getResult={getResult} />
      </div>
    </div>
  );
};
