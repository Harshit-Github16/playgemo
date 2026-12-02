import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IGame extends Document {
  gameMonetizeId?: string;
  title: string;
  slug: string;
  description: string;
  instructions: string;
  controls: string;
  category: string;
  tags: string[];
  thumbnail: string;
  url: string;
  width?: string | number;
  height?: string | number;
  seoTitle?: string;
  seoDescription?: string;
  canonicalUrl?: string;
  isActive: boolean;
  isIndexable: boolean;
  playCount: number;
  featured?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GameSchema: Schema<IGame> = new Schema(
  {
    gameMonetizeId: {
      type: String,
      unique: true,
      sparse: true,
      index: true,
      trim: true,
    },
    title: {
      type: String,
      required: [true, 'Game title is required'],
      trim: true,
      maxlength: [160, 'Title cannot exceed 160 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
    instructions: {
      type: String,
      default: '',
      trim: true,
    },
    controls: {
      type: String,
      default: '',
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      lowercase: true,
      trim: true,
      index: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    thumbnail: {
      type: String,
      required: [true, 'Thumbnail image URL is required'],
      trim: true,
    },
    url: {
      type: String,
      required: [true, 'Game playable URL is required'],
      trim: true,
    },
    width: {
      type: Schema.Types.Mixed,
      default: 800,
    },
    height: {
      type: Schema.Types.Mixed,
      default: 600,
    },
    seoTitle: {
      type: String,
      trim: true,
      maxlength: [100, 'SEO title should ideally not exceed 100 characters'],
    },
    seoDescription: {
      type: String,
      trim: true,
      maxlength: [200, 'SEO description should ideally not exceed 200 characters'],
    },
    canonicalUrl: {
      type: String,
      trim: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    isIndexable: {
      type: Boolean,
      default: true,
      index: true,
    },
    playCount: {
      type: Number,
      default: 0,
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Scalable compound indexes for fast category queries, listings, and sitemaps
GameSchema.index({ isActive: 1, isIndexable: 1, category: 1 });
GameSchema.index({ isActive: 1, isIndexable: 1, createdAt: -1 });

export const Game: Model<IGame> =
  mongoose.models.Game || mongoose.model<IGame>('Game', GameSchema);
