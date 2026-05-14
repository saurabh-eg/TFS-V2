import mongoose, { type Model } from "mongoose";

export function isObjectId(value: string) {
  return mongoose.isValidObjectId(value);
}

export async function findByIdentifier<T>(
  model: Model<T>,
  identifier: string,
  query: Record<string, unknown> = {}
) {
  if (isObjectId(identifier)) {
    return model.findOne({ _id: identifier, ...query });
  }

  return model.findOne({ slug: identifier, ...query });
}
