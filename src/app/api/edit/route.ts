import authOptions from "@/lib/auth";
import { cloudinaryUpload } from "@/lib/cloudinary";
import dbConnect from "@/lib/db";
import User from "@/model/user.model";
import { getServerSession } from "next-auth";
import { NextRequest, NextResponse } from "next/server";

export async function PUT(req: NextRequest) {
  try {
    await dbConnect();
    const session = await getServerSession(authOptions);
    if (!session || !session.user.email || !session.user.id) {
      return NextResponse.json({ message: "unautorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const name = formData.get("name") as string;
    const image = formData.get("image") as Blob | null;

    let imgUrl;
    if (image) {
      imgUrl = await cloudinaryUpload(image);
    }

    const user = await User.findByIdAndUpdate(
      {
        _id: session.user.id,
      },
      {
        name,
        image: imgUrl,
      },
      {
        new: true,
      },
    );

    if (!user) {
      return NextResponse.json({ message: "user not found" }, { status: 404 });
    }

    return NextResponse.json({ user }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { message: "something went wrong edit error: ", error },
      { status: 500 },
    );
  }
}
