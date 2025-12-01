import { useState } from "react";

export const useExhibitionData = (authToken: string) => {
  const [getResult, setGetResult] = useState("");
  const [getStatus, setGetStatus] = useState("");

  const handleGetData = async () => {
    if (!authToken) {
      setGetStatus("error");
      setGetResult("Please authenticate first");
      return;
    }

    setGetStatus("loading");
    try {
      const response = await fetch("/api/v1/exhibition", {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        setGetStatus("error");
        setGetResult(
          "Error: API endpoint not found. Please ensure the API routes are created in your Next.js app."
        );
        return;
      }

      const data = await response.json();
      setGetResult(JSON.stringify(data, null, 2));
      setGetStatus(response.ok ? "success" : "error");
    } catch (error) {
      setGetStatus("error");
      setGetResult(
        "Error: " +
          (error as Error).message +
          "\n\nMake sure you have:\n1. Created app/api/v1/exhibition/route.ts\n2. Created data/exhibitions.json\n3. Installed jsonwebtoken package"
      );
    }
  };

  return {
    getResult,
    getStatus,
    handleGetData,
  };
};
