import Image from "next/image";
import connectDB from "@/lib/mongodb";
import Teacher from "@/models/Teacher";
import { Users, GraduationCap, BookOpen, Phone } from "lucide-react";

export const dynamic = "force-dynamic";

async function getTeachers() {
  try {
    await connectDB();
    const teachers = await Teacher.find({}).sort({ createdAt: 1 }).lean();
    return JSON.parse(JSON.stringify(teachers));
  } catch (error) {
    console.error("Error fetching teachers:", error);
    return [];
  }
}

export default async function TeachersPage() {
  const teachers = await getTeachers();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-full text-sm font-bold mb-3">
          <Users className="w-4 h-4" />
          <span>আমাদের গর্ব</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
          অভিজ্ঞ শিক্ষকমণ্ডলী
        </h1>
        <p className="text-slate-600">
          Islamic Bright School-এর নিবেদিতপ্রাণ ও প্রশিক্ষিত শিক্ষকবৃন্দ, যাঁরা প্রতিটি শিশুকে পরম যত্নে গড়ে তুলছেন।
        </p>
      </div>

      {teachers.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-14 text-center max-w-xl mx-auto">
          <Users className="w-14 h-14 text-slate-300 mx-auto mb-3" />
          <h3 className="text-xl font-bold text-slate-700">
            এখনো শিক্ষকদের তথ্য যুক্ত করা হয়নি
          </h3>
          <p className="text-slate-500 text-sm mt-1">
            অ্যাডমিন প্যানেল থেকে শিক্ষকদের প্রোফাইল যুক্ত করলে তা এখানে সুন্দরভাবে দেখা যাবে।
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teachers.map((teacher) => (
            <div
              key={teacher._id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg border border-slate-200/80 transition group"
            >
              <div className="relative h-64 w-full bg-slate-100 overflow-hidden">
                <Image
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  fill
                  className="object-cover group-hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-6">
                <span className="inline-block bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 mb-2">
                  {teacher.designation}
                </span>
                <h2 className="text-2xl font-bold text-slate-900 mb-3">
                  {teacher.name}
                </h2>

                <div className="space-y-2 text-sm text-slate-600 border-t border-slate-100 pt-3">
                  <p className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>পাঠদানের বিষয়: <strong>{teacher.subject}</strong></span>
                  </p>
                  {teacher.qualification && (
                    <p className="flex items-center gap-2">
                      <GraduationCap className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>শিক্ষাগত যোগ্যতা: {teacher.qualification}</span>
                    </p>
                  )}
                  {teacher.phone && (
                    <p className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{teacher.phone}</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
