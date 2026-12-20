import mongoose from "mongoose";

const TeacherSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "শিক্ষকের নাম দিতে হবে"],
      trim: true,
    },
    designation: {
      type: String,
      required: [true, "পদবী দিতে হবে (যেমন: প্রধান শিক্ষক, সহকারী শিক্ষক)"],
      trim: true,
    },
    subject: {
      type: String,
      default: "সকল বিষয়",
    },
    qualification: {
      type: String,
      default: "",
    },
    phone: {
      type: String,
      default: "",
    },
    photoUrl: {
      type: String,
      required: [true, "শিক্ষকের ছবি আপলোড করতে হবে"],
    },
  },
  { timestamps: true }
);

export default mongoose.models.Teacher || mongoose.model("Teacher", TeacherSchema);

