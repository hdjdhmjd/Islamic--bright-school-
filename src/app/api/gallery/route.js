import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Gallery from "@/models/Gallery";

export async function GET() {
  try {
    await connectDB();
    const photos = await Gallery.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: photos }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "গ্যালারি লোড করা যায়নি", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const adminPin = request.headers.get("x-admin-pin");
    if (adminPin !== process.env.ADMIN_PIN) {
      return NextResponse.json(
        { success: false, message: "ভুল অ্যাডমিন পিন! অনুমতি নেই।" },
        { status: 401 }
      );
    }

    await connectDB();
    const body = await request.json();
    const newPhoto = await Gallery.create(body);

    return NextResponse.json(
      { success: true, message: "ছবি গ্যালারিতে যুক্ত হয়েছে!", data: newPhoto },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "ছবি সেভ করা যায়নি", error: error.message },
      { status: 400 }
    );
  }
}
