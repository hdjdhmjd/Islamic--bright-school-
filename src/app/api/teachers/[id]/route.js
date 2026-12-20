import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Teacher from "@/models/Teacher";

export async function DELETE(request, { params }) {
  try {
    const adminPin = request.headers.get("x-admin-pin");
    if (adminPin !== process.env.ADMIN_PIN) {
      return NextResponse.json(
        { success: false, message: "ভুল অ্যাডমিন পিন! ডিলিট করার অনুমতি নেই।" },
        { status: 401 }
      );
    }

    await connectDB();
    const { id } = await params;

    const deletedTeacher = await Teacher.findByIdAndDelete(id);

    if (!deletedTeacher) {
      return NextResponse.json(
        { success: false, message: "শিক্ষকের তথ্য পাওয়া যায়নি" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "শিক্ষকের তথ্য মুছে ফেলা হয়েছে" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "ডিলিট করতে সমস্যা হয়েছে", error: error.message },
      { status: 500 }
    );
  }
}
