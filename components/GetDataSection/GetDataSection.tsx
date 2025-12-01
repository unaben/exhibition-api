import React from "react";
import cn from "classnames";
import { AlertCircle } from "lucide-react";
import { GetDataSectionProps } from "./GetDataSection.types";
import styles from "./GetDataSection.module.css";

export const GetDataSection: React.FC<GetDataSectionProps> = ({
  authToken,
  getStatus,
  onGetData,
}) => {
  return (
    <div className={styles.sectionCard}>
      <h2 className={styles.sectionTitle}>2. Get Exhibition Data</h2>
      <p className={styles.endpoint}>GET /api/v1/exhibition</p>

      <button
        onClick={onGetData}
        disabled={getStatus === "loading" || !authToken}
        className={cn(styles.getDataButton, {
          [styles.getDataButtonDisabled]: getStatus === "loading" || !authToken,
        })}
      >
        {getStatus === "loading" ? "Fetching..." : "Fetch Exhibition Data"}
      </button>

      {!authToken && (
        <div className={styles.warningMessage}>
          <AlertCircle className={styles.warningIcon} />
          <span>Authenticate first to enable this button</span>
        </div>
      )}
    </div>
  );
};
