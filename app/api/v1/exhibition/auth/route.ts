import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-key";
const DUMMY_BEARER_TOKEN =
  process.env.DUMMY_BEARER_TOKEN || "dummy-bearer-token-12345";

export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get("authorization");

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json(
        { error: "Missing or invalid authorization header" },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);
    console.log({token});
    

    if (token !== DUMMY_BEARER_TOKEN) {
      return NextResponse.json(
        { error: "Invalid bearer token" },
        { status: 401 }
      );
    }

    // Generate JWT token with 30 minutes expiration
    const jwtToken = jwt.sign(
      {
        userId: "user-123",
        role: "viewer",
        iat: Math.floor(Date.now() / 1000),
      },
      JWT_SECRET,
      { expiresIn: "30m" }
    );

    return NextResponse.json(
      {
        token: jwtToken,
        expiresIn: 1800,
        tokenType: "Bearer",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Authentication error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
