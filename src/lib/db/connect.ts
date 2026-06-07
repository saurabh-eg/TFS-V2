import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

/**
 * Global mongoose connection cache
 * Prevents multiple connections in development (hot reload)
 */
interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

// Extend global type to include mongoose cache
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

/**
 * Connect to MongoDB
 * Uses connection caching to prevent multiple connections
 *
 * @example
 * import { connectDB } from "@/lib/db/connect";
 *
 * export async function GET() {
 *   await connectDB();
 *   const data = await Model.find();
 *   return Response.json(data);
 * }
 */
export async function connectDB(options: { silentFailure?: boolean } = {}): Promise<typeof mongoose> {
  if (cached?.conn) {
    return cached.conn;
  }

  if (!cached?.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
    };

    cached!.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
      console.log("✅ MongoDB connected successfully");
      return mongoose;
    });
  }

  try {
    cached!.conn = await cached!.promise;
  } catch (e) {
    cached!.promise = null;
    if (!options.silentFailure) {
      console.error("❌ MongoDB connection error:", e);
    }
    throw e;
  }

  return cached!.conn;
}

/**
 * Disconnect from MongoDB
 * Useful for testing and graceful shutdown
 */
export async function disconnectDB(): Promise<void> {
  if (cached?.conn) {
    await mongoose.disconnect();
    cached.conn = null;
    cached.promise = null;
    console.log("MongoDB disconnected");
  }
}

export default connectDB;
