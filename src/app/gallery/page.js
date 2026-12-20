import Image from "next/image";
import connectDB from "@/lib/mongodb";
import Gallery from "@/models/Gallery";
import { FadeUp, HoverCard } from "@/components/MotionBox";
import { Camera, ImageIcon } from "lucide-react";

export const revalidate = 60;

async function getGalleryPhotos() {
  try {
    await connectDB();
    const photos = await Gallery.find({}).sort({ createdAt: -1 }).lean();
    return JSON.parse(JSON.stringify(photos));
  } catch (error) {
    console.error("Gallery fetch error:", error);
    return [];
  }
}

export default async function GalleryPage() {
  const photos = await getGalleryPhotos();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <FadeUp className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold mb-3">
          <Camera className="w-4 h-4" />
          <span>স্মৃতিময় মুহূর্ত</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
          স্কুল ফটো গ্যালারি
        </h1>
        <p className="text-slate-600">
          Islamic Bright School-এর পাঠদান, বার্ষিক ক্রীড়া, সাংস্কৃতিক অনুষ্ঠান ও আনন্দময় ক্যাম্পাসের কিছু স্থিরচিত্র
        </p>
      </FadeUp>

      {photos.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-14 text-center max-w-xl mx-auto">
          <ImageIcon className="w-14 h-14 text-slate-300 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-slate-700">এখনো কোনো ছবি আপলোড করা হয়নি</h3>
          <p className="text-slate-500 text-sm mt-1">
            অ্যাডমিন প্যানেলের গ্যালারি অপশন থেকে ছবি যুক্ত করলে তা এখানে দেখা যাবে।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {photos.map((photo, index) => (
            <FadeUp key={photo._id} delay={index * 0.08}>
              <HoverCard className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200/80 transition group">
                <div className="relative h-64 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={photo.imageUrl}
                    alt={photo.title}
                    fill
                    className="object-cover group-hover:scale-110 transition duration-500"
                  />
                  <span className="absolute top-3 left-3 bg-slate-900/75 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
                    {photo.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-800">{photo.title}</h3>
                </div>
              </HoverCard>
            </FadeUp>
          ))}
        </div>
      )}
    </div>
  );
}
