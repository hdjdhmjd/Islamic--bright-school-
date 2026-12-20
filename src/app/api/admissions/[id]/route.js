import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Admission from "@/models/Admission";

// ১. আবেদনের স্ট্যাটাস আপডেট করার লজিক (PUT - Approved বা Rejected)
export async function PUT(request, { params }) {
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
    const { status } = await request.json();

    const updatedAdmission = await Admission.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!updatedAdmission) {
      return NextResponse.json(
        { success: false, message: "আবেদনটি খুঁজে পাওয়া যায়নি" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: `আবেদনটি ${status} করা হয়েছে`, data: updatedAdmission },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "আপডেট করতে সমস্যা হয়েছে", error: error.message },
      { status: 500 }
    );
  }
}

// ২. কোনো আবেদন মুছে ফেলার লজিক (DELETE)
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

    const deletedAdmission = await Admission.findByIdAndDelete(id);

    if (!deletedAdmission) {
      return NextResponse.json(
        { success: false, message: "আবেদনটি খুঁজে পাওয়া যায়নি" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: "আবেদনটি সফলভাবে মুছে ফেলা হয়েছে" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "ডিলিট করতে সমস্যা হয়েছে", error: error.message },
      { status: 500 }
    );
  }
}
