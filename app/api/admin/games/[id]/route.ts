import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { Game } from '@/lib/models/Game';
import { getGameBySlug } from '@/lib/db/games';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const game = await getGameBySlug(params.id, { includeInactive: true });
    if (game) {
      return NextResponse.json(game);
    }
  } catch (err: any) {
    console.warn('Game lookup failed:', err.message);
  }

  return NextResponse.json({ error: 'Game not found' }, { status: 404 });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const {
      title,
      slug,
      category,
      description,
      instructions,
      controls,
      seoTitle,
      seoDescription,
      canonicalUrl,
      isActive,
      isIndexable,
    } = body;

    // Validate slug
    const normalizedSlug = (slug || '').toLowerCase().trim();
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(normalizedSlug)) {
      return NextResponse.json(
        { error: 'Slug must contain only lowercase letters, numbers, and single hyphens' },
        { status: 400 }
      );
    }

    const mongooseConn = await connectToDatabase();
    if (mongooseConn) {
      // Check for slug duplication with other games
      const existing = await Game.findOne({
        slug: normalizedSlug,
        $and: [
          { _id: { $ne: params.id } },
          { gameMonetizeId: { $ne: params.id } },
        ],
      });
      if (existing) {
        return NextResponse.json(
          { error: `Slug "${normalizedSlug}" is already taken by another game` },
          { status: 409 }
        );
      }

      const updated = await Game.findOneAndUpdate(
        { $or: [{ _id: params.id.length === 24 ? params.id : null }, { gameMonetizeId: params.id }, { slug: params.id }] },
        {
          $set: {
            title,
            slug: normalizedSlug,
            category,
            description,
            instructions,
            controls,
            seoTitle: seoTitle || undefined,
            seoDescription: seoDescription || undefined,
            canonicalUrl: canonicalUrl || undefined,
            isActive: isActive !== false,
            isIndexable: isIndexable !== false,
          },
        },
        { new: true, upsert: true }
      );

      return NextResponse.json(updated);
    }

    // In-memory update confirmation
    const game = await getGameBySlug(params.id, { includeInactive: true });
    if (game) {
      Object.assign(game, {
        title,
        slug: normalizedSlug,
        category,
        description,
        instructions,
        controls,
        seoTitle,
        seoDescription,
        canonicalUrl,
        isActive: isActive !== false,
        isIndexable: isIndexable !== false,
        updatedAt: new Date(),
      });
      return NextResponse.json(game);
    }

    return NextResponse.json({ error: 'Game not found' }, { status: 404 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
