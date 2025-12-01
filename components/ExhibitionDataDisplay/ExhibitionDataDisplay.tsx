import React from 'react';
import { Exhibition } from '@/types/api';
import styles from './ExhibitionDataDisplay.module.css';

interface ExhibitionDataDisplayProps {
  getResult: string;
}

export const ExhibitionDataDisplay: React.FC<ExhibitionDataDisplayProps> = ({ getResult }) => {
  if (!getResult) return null;

  const renderExhibitionData = () => {
    try {
      const data = JSON.parse(getResult);
      if (data.data && Array.isArray(data.data)) {
        return data.data.map((exhibition: Exhibition, index: number) => (
          <details key={exhibition.id} className={styles.exhibitionCard}>
            <summary className={styles.exhibitionSummary}>
              <div className={styles.exhibitionHeader}>
                <div className={styles.exhibitionInfo}>
                  <h3 className={styles.exhibitionTitle}>{exhibition.title}</h3>
                  <p className={styles.exhibitionMeta}>
                    {exhibition.location} • {exhibition.date}
                  </p>
                </div>
                <span className={styles.exhibitionNumber}>#{index + 1}</span>
              </div>
            </summary>
            <div className={styles.exhibitionContent}>
              <pre className={styles.exhibitionJson}>
                {JSON.stringify(exhibition, null, 2)}
              </pre>
            </div>
          </details>
        ));
      }
    } catch (e) {
        console.error((e as Error).message);
    }

    return (
      <pre className={styles.rawData}>
        {getResult}
      </pre>
    );
  };

  return <>{renderExhibitionData()}</>;
};
