/* eslint-disable @typescript-eslint/no-unused-vars */
import Next from "next";

declare global {
  namespace NodeJS {
    interface ProcessEnv {
      JWT_SECRET: string;
      NEXT_PUBLIC_DUMMY_BEARER_TOKEN: string;
      NEXT_PUBLIC_EXHIBITION_BASE_URL: string;
    }
  }
}
