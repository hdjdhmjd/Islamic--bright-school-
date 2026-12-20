import mongoose from "mongoose";

const GallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "ছবির শিরোনাম দিতে হবে"],
      trim: true,
    },
    category: {
      type: String,
      enum: ["ক্যাম্পাস", "অনুষ্ঠান", "ক্লাসরুম", "খেলাধুলা"],
      default: "ক্যাম্পাস",
    },
    imageUrl: {
      type: String,
      required: [true, "ছবি আপলোড করতে হবে"],
    },
  },
  { timestamps: true }
);

export default mongoose.models.Gallery || mongoose.model("Gallery", GallerySchema);
