import React from "react";
import cn from "classnames";
import { CheckCircle, Copy } from "lucide-react";
import type { AuthenticationSectionProps } from "./AuthenticationSection.types";
import styles from "./AuthenticationSection.module.css";

export const AuthenticationSection: React.FC<AuthenticationSectionProps> = ({
  authToken,
  authStatus,
  tokenCreatedAt,
  onAuth,
  onCopy,
}) => {
  return (
    <div className={styles.sectionCard}>
      <h2 className={styles.sectionTitle}>1. Authenticate</h2>
      <p className={styles.endpoint}>POST /api/v1/exhibition/auth</p>
      <button
        onClick={onAuth}
        disabled={authStatus === "loading"}
        className={cn(styles.authButton, {
          [styles.authButtonDisabled]: authStatus === "loading",
        })}
      >
        {authStatus === "loading" ? "Authenticating..." : "Get JWT Token"}
      </button>

      {authToken && (
        <div className={styles.tokenContainer}>
          <div className={styles.tokenHeader}>
            <span className={styles.tokenLabel}>
              {authStatus === "success" ? "Access Token:" : "Error Details:"}
            </span>
            {authStatus === "success" && (
              <button
                onClick={() => onCopy(authToken)}
                className={styles.copyButton}
              >
                <Copy className={styles.copyIcon} />
              </button>
            )}
          </div>
          <div
            className={cn(styles.tokenDisplay, {
              [styles.tokenSuccess]: authStatus === "success",
              [styles.tokenError]: authStatus !== "success",
            })}
          >
            {authToken}
          </div>
          {authStatus === "success" && (
            <div className={styles.tokenInfo}>
              <div className={styles.expiryInfo}>
                <CheckCircle className={styles.checkIcon} />
                <span>Token expires in 30 minutes</span>
              </div>
              <div className={styles.createdInfo}>
                <span>Created at: {tokenCreatedAt}</span>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
