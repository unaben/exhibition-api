import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { promises as fs } from 'fs';
import path from 'path';
import { Exhibition } from '@/types/exhibition';

const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret-key';

interface ExhibitionData {
  data: Exhibition[];
}

export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Missing or invalid authorization header' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    try {
      jwt.verify(token, JWT_SECRET);
    } catch (jwtError) {
      if (jwtError instanceof jwt.TokenExpiredError) {
        return NextResponse.json(
          { error: 'Token has expired' },
          { status: 401 }
        );
      }
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }

    const filePath = path.join(process.cwd(), 'data', 'exhibitions.json');
    const fileContents = await fs.readFile(filePath, 'utf8');
    const exhibitionData: ExhibitionData = JSON.parse(fileContents);

    return NextResponse.json(exhibitionData, { status: 200 });
  } catch (error) {
    console.error('Error fetching exhibitions:', error);
    
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
      return NextResponse.json(
        { error: 'Exhibition data file not found' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}