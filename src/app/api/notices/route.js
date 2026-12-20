import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Notice from "@/models/Notice";

// ১. সব নোটিশ ডাটাবেজ থেকে আনার লজিক (GET)
export async function GET() {
  try {
    await connectDB();
    const notices = await Notice.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: notices }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "নোটিশ লোড করতে সমস্যা হয়েছে", error: error.message },
      { status: 500 }
    );
  }
}

// ২. নতুন নোটিশ ডাটাবেজে সেভ করার লজিক (POST)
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

    const newNotice = await Notice.create(body);
    return NextResponse.json(
      { success: true, message: "নোটিশ সফলভাবে প্রকাশিত হয়েছে!", data: newNotice },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "নোটিশ সেভ করা যায়নি", error: error.message },
      { status: 400 }
    );
  }
}

