import { NextRequest } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { User } from "@/lib/db/models";
import { loginSchema } from "@/lib/validations";
import { sendError, sendSuccess, sendValidationError } from "@/lib/api/http";
import { getTokenPair, buildUserResponse } from "@/lib/api/auth";

// Development test user (for when MongoDB is not available)
const DEV_TEST_USER = {
  _id: "dev-test-user-id",
  email: "shashi.bkumar21@gmail.com",
  password: "Shashi@123",
  name: "Shashi Kumar",
  role: "admin" as const,
  image: "/images/team/shashi.jpg",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const payload = loginSchema.parse(body);

    // Try to connect to database
    try {
      await connectDB();
    } catch (dbError) {
      // Database connection failed - use dev fallback if credentials match
      if (process.env.NODE_ENV === "development") {
        if (
          payload.email === DEV_TEST_USER.email &&
          payload.password === DEV_TEST_USER.password
        ) {
          const tokens = getTokenPair({
            sub: DEV_TEST_USER._id,
            email: DEV_TEST_USER.email,
            name: DEV_TEST_USER.name,
            role: DEV_TEST_USER.role,
            image: DEV_TEST_USER.image,
          });

          return sendSuccess(
            {
              user: {
                id: DEV_TEST_USER._id,
                email: DEV_TEST_USER.email,
                name: DEV_TEST_USER.name,
                role: DEV_TEST_USER.role,
                image: DEV_TEST_USER.image,
              },
              ...tokens,
            },
            "Login successful (dev mode)"
          );
        } else {
          return sendError("Invalid email or password", 401);
        }
      } else {
        return sendError("Database connection failed", 503);
      }
    }

    // Database is connected - authenticate normally
    const user = await User.findOne({ email: payload.email }).select("+password");

    if (!user || !(await user.comparePassword(payload.password))) {
      return sendError("Invalid email or password", 401);
    }

    user.lastLogin = new Date();
    await user.save();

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
      "Login successful"
    );
  } catch (error) {
    return sendValidationError(error);
  }
}
