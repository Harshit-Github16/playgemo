import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/playgemo';
const GAMEMONETIZE_FEED_URL = process.env.GAMEMONETIZE_FEED_URL || 'https://gamemonetize.com/feed.php?format=0&page=1';

const GameSchema = new mongoose.Schema(
  {
    gameMonetizeId: { type: String, unique: true, sparse: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: String,
    instructions: String,
    controls: String,
    category: { type: String, required: true },
    tags: [String],
    thumbnail: { type: String, required: true },
    url: { type: String, required: true },
    width: mongoose.Schema.Types.Mixed,
    height: mongoose.Schema.Types.Mixed,
    seoTitle: String,
    seoDescription: String,
    canonicalUrl: String,
    isActive: { type: Boolean, default: true },
    isIndexable: { type: Boolean, default: true },
    playCount: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Game = mongoose.models.Game || mongoose.model('Game', GameSchema);

function generateSlug(title, id) {
  const clean = (title || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return clean ? `${clean}-${id}` : `game-${id}`;
}

async function seed() {
  console.log(`Fetching GameMonetize feed from: ${GAMEMONETIZE_FEED_URL}`);
  try {
    const res = await fetch(GAMEMONETIZE_FEED_URL);
    if (!res.ok) throw new Error(`Feed HTTP ${res.status}`);
    const items = await res.json();
    console.log(`Fetched ${items.length} actual games from GameMonetize feed.`);

    console.log(`Connecting to MongoDB at: ${MONGODB_URI}`);
    await mongoose.connect(MONGODB_URI);

    let count = 0;
    // Seed first 200 games from feed
    for (const raw of items.slice(0, 200)) {
      if (!raw.id || !raw.title || !raw.url) continue;
      const id = String(raw.id);
      const slug = generateSlug(raw.title, id);
      const category = (raw.category || 'Arcade').toLowerCase().trim();
      const tags = (raw.tags || '').split(',').map((t) => t.trim()).filter(Boolean);

      await Game.findOneAndUpdate(
        { gameMonetizeId: id },
        {
          $set: {
            gameMonetizeId: id,
            title: raw.title,
            slug,
            description: raw.description || '',
            instructions: raw.instructions || '',
            controls: raw.instructions || '',
            category,
            tags,
            thumbnail: raw.thumb,
            url: raw.url,
            width: raw.width || 800,
            height: raw.height || 600,
            isActive: true,
            isIndexable: true,
          },
        },
        { upsert: true, new: true }
      );
      count++;
    }

    console.log(`Seeding complete! Upserted ${count} real GameMonetize games into MongoDB.`);
    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
