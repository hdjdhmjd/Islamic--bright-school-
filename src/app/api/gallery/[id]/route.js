import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Gallery from "@/models/Gallery";

export async function DELETE(request, { params }) {
  try {
    const adminPin = request.headers.get("x-admin-pin");
    if (adminPin !== process.env.ADMIN_PIN) {
      return NextResponse.json(
        { success: false, message: "ভুল অ্যাডমিন পিন! অনুমতি নেই।" },
        { status: 401 }
      );
    }

    await connectDB();
    const { id } = await params;
    const deleted = await Gallery.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json({ success: false, message: "ছবি পাওয়া যায়নি" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "ছবি মুছে ফেলা হয়েছে" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "ডিলিট করতে সমস্যা হয়েছে", error: error.message },
      { status: 500 }
    );
  }
}
