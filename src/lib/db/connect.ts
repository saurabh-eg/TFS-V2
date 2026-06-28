import mongoose, { HydratedDocument } from "mongoose";
import type { IUser } from "@/lib/db/models";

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
  seeded: boolean;
}

declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null, seeded: false };
}

/**
 * Sync admin credentials from environment variables on every server start.
 *
 * Behaviour:
 *  1. If ADMIN_EMAIL + ADMIN_PASSWORD are set in env:
 *     a. Find user by ADMIN_EMAIL → update name & password from env.
 *     b. If that email isn't in DB → find any existing super_admin and
 *        overwrite their email, name, and password (handles email changes).
 *     c. If no admin exists at all → create a fresh super_admin.
 *  2. If env vars are missing → warn and skip (no changes made).
 *
 * This means: edit .env.local → restart server → new credentials active.
 */
async function syncAdminFromEnv(): Promise<void> {
  if (cached?.seeded) return;

  const email    = process.env.ADMIN_EMAIL?.toLowerCase().trim();
  const password = process.env.ADMIN_PASSWORD;
  const name     = process.env.ADMIN_NAME?.trim() || "Admin";

  if (!email || !password) {
    console.warn(
      "⚠️  [admin-sync] ADMIN_EMAIL or ADMIN_PASSWORD not set in .env.local.\n" +
      "   Admin credentials will not be synced automatically."
    );
    cached!.seeded = true;
    return;
  }

  try {
    const { User } = await import("@/lib/db/models");
    const bcrypt   = await import("bcryptjs");

    // 1. Try to find user by the configured email
    let admin: HydratedDocument<IUser> | null = await User.findOne({ email }).select("+password") as HydratedDocument<IUser> | null;

    if (!admin) {
      // 2. Email changed — repurpose the existing super_admin account
      admin = await User.findOne({ role: { $in: ["super_admin", "admin"] } }).select("+password") as HydratedDocument<IUser> | null;
    }

    if (admin) {
      // Check what actually needs updating to avoid unnecessary DB writes
      const emailChanged    = admin.email !== email;
      const nameChanged     = admin.name  !== name;
      const passwordChanged = !(await bcrypt.compare(password, admin.password));

      if (!emailChanged && !nameChanged && !passwordChanged) {
        // Everything already matches — no DB write needed
        cached!.seeded = true;
        return;
      }

      if (emailChanged)    admin.email    = email;
      if (nameChanged)     admin.name     = name;
      if (passwordChanged) admin.password = password; // pre-save hook hashes it

      await admin.save();
      console.log(`✅ [admin-sync] Admin credentials updated → ${email}`);
    } else {
      // 3. No admin at all — create the first one
      await User.create({ name, email, password, role: "super_admin" });
      console.log(`✅ [admin-sync] First super-admin created → ${email}`);
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (!msg.includes("duplicate key") && !msg.includes("E11000")) {
      console.error("❌ [admin-sync] Failed to sync admin:", msg);
    }
  } finally {
    cached!.seeded = true;
  }
}

/**
 * Connect to MongoDB with connection caching.
 * On the very first successful connection per server process,
 * syncs the super_admin account from ADMIN_EMAIL / ADMIN_PASSWORD env vars.
 */
export async function connectDB(options: { silentFailure?: boolean } = {}): Promise<typeof mongoose> {
  if (cached?.conn) {
    return cached.conn;
  }

  if (!cached?.promise) {
    const opts = {
      bufferCommands: false,
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    };

    cached!.promise = mongoose.connect(MONGODB_URI!, opts).then((m) => {
      console.log("✅ MongoDB connected successfully");
      return m;
    });
  }

  try {
    cached!.conn = await cached!.promise;
    // Sync admin credentials from env on first successful connection
    void syncAdminFromEnv();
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
 * Disconnect from MongoDB.
 * Useful for testing and graceful shutdown.
 */
export async function disconnectDB(): Promise<void> {
  if (cached?.conn) {
    await mongoose.disconnect();
    cached.conn    = null;
    cached.promise = null;
    cached.seeded  = false;
    console.log("MongoDB disconnected");
  }
}

export default connectDB;
