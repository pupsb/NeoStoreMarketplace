import { Schema } from 'mongoose';
import { GameStatus, GamePlatform } from '../game.constants';

export const GameSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      default: null,
    },
    icon: {
      type: String,
      default: null,
    },
    banner: {
      type: String,
      default: null,
    },
    coverImage: {
      type: String,
      default: null,
    },
    sortOrder: {
      type: Number,
      default: 0,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    isPopular: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: Object.values(GameStatus),
      default: GameStatus.ACTIVE,
      required: true,
    },
    supportedPlatforms: {
      type: [String],
      enum: Object.values(GamePlatform),
      default: [],
    },
    metadata: {
      type: Schema.Types.Mixed,
      default: null,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      default: null,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      default: null,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    deletedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
    collection: 'games',
  },
);

// Indexes
GameSchema.index({ status: 1 });
GameSchema.index({ isFeatured: 1 });
GameSchema.index({ isPopular: 1 });
GameSchema.index({ sortOrder: 1 });
GameSchema.index({ isDeleted: 1 });
GameSchema.index({ name: 'text', slug: 'text' });

export const GAME_SCHEMA_NAME = 'Game';
