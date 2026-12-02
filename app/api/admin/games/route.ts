import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Game } from '@/lib/models/Game';
import { getGames } from '@/lib/db/games';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '50', 10);

  const data = await getGames({
    page,
    limit,
    activeOnly: false,
  });

  return NextResponse.json(data);
}
