import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Teacher from "@/models/Teacher";

// ১. সব শিক্ষকের তালিকা দেখা (পাবলিক)
export async function GET() {
  try {
    await connectDB();
    const teachers = await Teacher.find({}).sort({ createdAt: 1 });
    return NextResponse.json({ success: true, data: teachers }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "শিক্ষকদের তথ্য লোড করা যায়নি", error: error.message },
      { status: 500 }
    );
  }
}

// ২. নতুন শিক্ষক যুক্ত করা (শুধুমাত্র অ্যাডমিন)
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

    const newTeacher = await Teacher.create(body);
    return NextResponse.json(
      { success: true, message: "শিক্ষকের তথ্য সফলভাবে যুক্ত হয়েছে!", data: newTeacher },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "শিক্ষকের তথ্য সেভ করা যায়নি", error: error.message },
      { status: 400 }
    );
  }
}
