import mongoose from "mongoose";

const AdmissionSchema = new mongoose.Schema(
  {
    studentName: {
      type: String,
      required: [true, "শিক্ষার্থীর নাম দিতে হবে"],
      trim: true,
    },
    fatherName: {
      type: String,
      required: [true, "পিতার নাম দিতে হবে"],
      trim: true,
    },
    motherName: {
      type: String,
      required: [true, "মাতার নাম দিতে হবে"],
      trim: true,
    },
    dateOfBirth: {
      type: String,
      required: [true, "জন্ম তারিখ দিতে হবে"],
    },
    className: {
      type: String,
      enum: ["শিশু শ্রেণি (Play)", "প্রথম শ্রেণি", "দ্বিতীয় শ্রেণি", "তৃতীয় শ্রেণি", "চতুর্থ শ্রেণি", "পঞ্চম শ্রেণি"],
      required: [true, "শ্রেণি নির্বাচন করতে হবে"],
    },
    phone: {
      type: String,
      required: [true, "অভিভাবকের মোবাইল নম্বর দিতে হবে"],
    },
    address: {
      type: String,
      required: [true, "ঠিকানা দিতে হবে"],
    },
    photoUrl: {
      type: String,
      default: "",
    },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  { timestamps: true }
);

export default mongoose.models.Admission || mongoose.model("Admission", AdmissionSchema);
