import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { pin } = await request.json();

    if (pin === process.env.ADMIN_PIN) {
      return NextResponse.json(
        { success: true, message: "লগইন সফল হয়েছে!" },
        { status: 200 }
      );
    } else {
      return NextResponse.json(
        { success: false, message: "ভুল অ্যাডমিন পিন! আবার চেষ্টা করুন।" },
        { status: 401 }
      );
    }
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "সার্ভার এরর", error: error.message },
      { status: 500 }
    );
  }
}
