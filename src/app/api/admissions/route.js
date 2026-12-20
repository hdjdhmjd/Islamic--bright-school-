import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admission from "@/models/Admission";

// ১. সব ভর্তির আবেদন দেখার লজিক (শুধুমাত্র অ্যাডমিনের জন্য)
export async function GET(request) {
  try {
    const adminPin = request.headers.get("x-admin-pin");
    if (adminPin !== process.env.ADMIN_PIN) {
      return NextResponse.json(
        { success: false, message: "ভুল অ্যাডমিন পিন! আবেদন দেখার অনুমতি নেই।" },
        { status: 401 }
      );
    }

    await connectDB();
    const admissions = await Admission.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: admissions }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "আবেদনগুলো লোড করা যায়নি", error: error.message },
      { status: 500 }
    );
  }
}

// ২. নতুন ভর্তির আবেদন জমা নেওয়ার লজিক (পাবলিক - যেকোনো অভিভাবক ফর্ম পূরণ করতে পারবেন)
export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();

    const newAdmission = await Admission.create(body);
    return NextResponse.json(
      {
        success: true,
        message: "ভর্তির আবেদন সফলভাবে জমা হয়েছে! স্কুল কর্তৃপক্ষ শীঘ্রই যোগাযোগ করবে।",
        data: newAdmission,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "আবেদন জমা দেওয়া যায়নি। সব তথ্য সঠিকভাবে দিন।", error: error.message },
      { status: 400 }
    );
  }
}
