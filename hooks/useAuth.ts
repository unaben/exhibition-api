import { useState } from "react";
import { AuthResponse } from "@/types/api";

export const useAuth = () => {
  const [authToken, setAuthToken] = useState("");
  const [authStatus, setAuthStatus] = useState("");
  const [tokenCreatedAt, setTokenCreatedAt] = useState("");

  const handleAuth = async () => {
    setAuthStatus("loading");

    console.log('dummy token',process.env.NEXT_PUBLIC_DUMMY_BEARER_TOKEN);
    const AUTH_URL = `${process.env.NEXT_PUBLIC_EXHIBITION_BASE_URL}/auth`
    console.log('Auth_url', AUTH_URL);
    

    try {
      const response = await fetch(AUTH_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_DUMMY_BEARER_TOKEN}`,
          "Content-Type": "application/json",
        },
      });

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        setAuthStatus("error");
        setAuthToken(
          "Error: API endpoint not found. Please ensure the API routes are created in your Next.js app."
        );
        return;
      }

      const data: AuthResponse = await response.json();

      if (response.ok) {
        setAuthToken(data.token);
        setAuthStatus("success");
        setTokenCreatedAt(new Date().toLocaleString());
      } else {
        setAuthStatus("error");
        setAuthToken(JSON.stringify(data, null, 2));
      }
    } catch (error) {
      setAuthStatus("error");
      setAuthToken(
        "Error: " +
          (error as Error).message +
          "\n\nMake sure you have created the API routes:\n- app/api/v1/exhibition/auth/route.ts\n- app/api/v1/exhibition/route.ts"
      );
    }
  };

  return {
    authToken,
    authStatus,
    tokenCreatedAt,
    handleAuth,
  };
};
