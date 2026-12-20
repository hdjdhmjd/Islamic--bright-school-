import mongoose from "mongoose";

const NoticeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "নোটিশের শিরোনাম অবশ্যই দিতে হবে"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "নোটিশের বিস্তারিত বিবরণ দিতে হবে"],
    },
    category: {
      type: String,
      enum: ["সাধারণ", "পরীক্ষা", "ছুটি", "ভর্তি"],
      default: "সাধারণ",
    },
    isImportant: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Notice || mongoose.model("Notice", NoticeSchema);
