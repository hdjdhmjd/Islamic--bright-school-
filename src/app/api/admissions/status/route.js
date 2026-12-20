import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admission from "@/models/Admission";

export async function POST(request) {
  try {
    const { phone } = await request.json();

    if (!phone || phone.trim().length < 10) {
      return NextResponse.json(
        { success: false, message: "অনুগ্রহ করে সঠিক ১১ ডিজিটের মোবাইল নম্বর দিন।" },
        { status: 400 }
      );
    }

    await connectDB();

    // মোবাইল নম্বর অনুযায়ী আবেদন খোঁজা (একই নম্বরে একাধিক সন্তান থাকলে সবগুলো দেখাবে)
    const applications = await Admission.find({ phone: phone.trim() })
      .select("studentName fatherName className status photoUrl createdAt")
      .sort({ createdAt: -1 });

    if (applications.length === 0) {
      return NextResponse.json(
        { success: false, message: "এই মোবাইল নম্বরে কোনো ভর্তির আবেদন পাওয়া যায়নি।" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, data: applications },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "তথ্য খুঁজতে সমস্যা হয়েছে", error: error.message },
      { status: 500 }
    );
  }
}
