import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { registerSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { getTokenPair, buildUserResponse } from "@/lib/api/auth";

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    const body = await request.json();
    const payload = registerSchema.parse(body);

    const existingUser = await User.findOne({ email: payload.email });
    if (existingUser) {
      return sendError("Email already exists", 409);
    }

    const user = await User.create({
      name: payload.name,
      email: payload.email,
      password: payload.password,
      role: payload.role,
      image: payload.image,
    });

    const tokens = getTokenPair({
      sub: user._id.toString(),
      email: user.email,
      name: user.name,
      role: user.role,
      image: user.image,
    });

    return sendSuccess(
      {
        user: buildUserResponse(user),
        ...tokens,
      },
      "User registered",
      201
    );
  } catch (error) {
    return sendValidationError(error);
  }
}
