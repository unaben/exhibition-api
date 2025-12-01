import { Code } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useExhibitionData } from "@/hooks/useExhibitionData";
import { AuthenticationSection } from "../AuthenticationSection/AuthenticationSection";
import { GetDataSection } from "../GetDataSection/GetDataSection";
import { ResponseSection } from "../ResponseSection/ResponseSection";
import { SetupInstructions } from "../SetupInstructions/SetupInstructions";
import styles from "./ApiDocumentation.module.css";

export default function ApiDocumentation() {
  const { authToken, authStatus, tokenCreatedAt, handleAuth } = useAuth();
  const { getResult, getStatus, handleGetData } = useExhibitionData(authToken);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.header}>
          <Code className={styles.icon} />
            <h1 className={styles.title}>Exhibition API Testing</h1>
          </div>

          <div className={styles.grid}>
            <AuthenticationSection
              authToken={authToken}
              authStatus={authStatus}
              tokenCreatedAt={tokenCreatedAt}
              onAuth={handleAuth}
              onCopy={copyToClipboard}
            />

            <GetDataSection
              authToken={authToken}
              getStatus={getStatus}
              onGetData={handleGetData}
            />
          </div>
        </div>

        <ResponseSection getResult={getResult} onCopy={copyToClipboard} />

        <SetupInstructions />
      </div>
    </div>
  );
}
