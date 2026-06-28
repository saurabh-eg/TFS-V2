import mongoose, { Schema, Document, Model } from "mongoose";

/**
 * RevokedToken — stores invalidated JWT IDs (jti) so they cannot be
 * reused even before natural expiry.
 *
 * A TTL index on `expiresAt` automatically deletes documents once the
 * original token would have expired anyway, keeping the collection lean.
 */
export interface IRevokedToken extends Document {
  jti:       string;
  expiresAt: Date;
}

const RevokedTokenSchema = new Schema<IRevokedToken>({
  jti: {
    type:     String,
    required: true,
    unique:   true,
    index:    true,
  },
  expiresAt: {
    type:     Date,
    required: true,
    // MongoDB TTL index — document is automatically removed after this date
    expires:  0,
  },
});

export const RevokedToken: Model<IRevokedToken> =
  mongoose.models.RevokedToken ||
  mongoose.model<IRevokedToken>("RevokedToken", RevokedTokenSchema);

export default RevokedToken;
