import authOptions from "@/lib/auth";
import dbConnect from "@/lib/db";
import User from "@/model/user.model";
import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json(
        { message: "user does not have session" },
        { status: 401 },
      );
    }

    const user = await User.findById(session.user.id).select("-password");
    if (!user) {
      return NextResponse.json(
        { message: "user not found" },
        { status: 401 });
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "get user error, err: ", error },
      { status: 500 },
    );
  }
}
