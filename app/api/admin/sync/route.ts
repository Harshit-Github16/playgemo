import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Game } from '@/lib/models/Game';
import { fetchGameMonetizeFeed } from '@/lib/gamemonetize';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    let feedPage = 1;
    try {
      const body = await request.json();
      if (body.page && Number(body.page) > 0) {
        feedPage = Number(body.page);
      }
    } catch (e) {
      // No JSON body or empty
    }

    // Fetch official GameMonetize feed
    const games = await fetchGameMonetizeFeed(feedPage);

    if (!games || games.length === 0) {
      return NextResponse.json(
        { error: `Could not fetch games from GameMonetize feed page ${feedPage}` },
        { status: 502 }
      );
    }

    const mongooseConn = await connectToDatabase();
    let importedCount = 0;
    let updatedCount = 0;

    if (mongooseConn) {
      // Bulk operations to prevent duplicate records (Requirement 13)
      for (const item of games) {
        const existing = await Game.findOne({ gameMonetizeId: item.id });
        if (existing) {
          await Game.updateOne(
            { gameMonetizeId: item.id },
            {
              $set: {
                title: item.title,
                description: item.description,
                instructions: item.instructions,
                controls: item.controls,
                url: item.url,
                category: item.category,
                tags: item.tags,
                thumbnail: item.thumbnail,
                width: item.width,
                height: item.height,
                isActive: true,
                isIndexable: true,
              },
            }
          );
          updatedCount++;
        } else {
          await Game.create({
            gameMonetizeId: item.id,
            title: item.title,
            slug: item.slug,
            description: item.description,
            instructions: item.instructions,
            controls: item.controls,
            url: item.url,
            category: item.category,
            tags: item.tags,
            thumbnail: item.thumbnail,
            width: item.width,
            height: item.height,
            isActive: true,
            isIndexable: true,
            playCount: 0,
            featured: false,
          });
          importedCount++;
        }
      }

      return NextResponse.json({
        success: true,
        source: 'mongodb',
        feedPage,
        totalFetched: games.length,
        importedCount,
        updatedCount,
        message: `Successfully synchronized ${games.length} games from GameMonetize feed (Imported: ${importedCount}, Updated: ${updatedCount}).`,
      });
    }

    // When MongoDB is not configured, feed is cached in memory
    return NextResponse.json({
      success: true,
      source: 'in-memory-cache',
      feedPage,
      totalFetched: games.length,
      message: `Fetched and cached ${games.length} real games from GameMonetize feed page ${feedPage}. Connect MongoDB to persist permanently.`,
    });
  } catch (err: any) {
    console.error('Error syncing GameMonetize feed:', err);
    return NextResponse.json(
      { error: err.message || 'Failed to sync games' },
      { status: 500 }
    );
  }
}

