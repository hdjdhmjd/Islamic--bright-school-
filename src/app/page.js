import Link from "next/link";
import connectDB from "@/lib/mongodb";
import Notice from "@/models/Notice";
import { FadeUp, FloatingItem, HoverCard } from "@/components/MotionBox";
import {
  BookOpen,
  Users,
  Award,
  Bell,
  Calendar,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  GraduationCap,
  Star,
} from "lucide-react";

export const revalidate = 60;

async function getNotices() {
  try {
    await connectDB();
    const notices = await Notice.find({}).sort({ createdAt: -1 }).limit(6).lean();
    return JSON.parse(JSON.stringify(notices));
  } catch (error) {
    console.error("Error fetching notices:", error);
    return [];
  }
}

export default async function HomePage() {
  const notices = await getNotices();

  return (
    <div className="overflow-hidden">
      {/* ১. হিরো সেকশন */}
      <section className="relative bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 text-white">
        <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeUp className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 bg-emerald-800/80 border border-emerald-500/40 px-4 py-1.5 rounded-full text-sm font-medium text-emerald-100 mb-6">
              <Sparkles className="w-4 h-4 text-amber-300 animate-spin" />
              <span>২০২৭ শিক্ষাবর্ষে শিশু থেকে ৫ম শ্রেণি পর্যন্ত ভর্তি চলছে</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              আনন্দময় পরিবেশে গড়ে উঠুক আপনার{" "}
              <span className="text-amber-300">সন্তানের উজ্জ্বল ভবিষ্যৎ</span>
            </h1>

            <p className="text-lg sm:text-xl text-emerald-100/90 mb-8 leading-relaxed">
              Islamic Bright School — আধুনিক পাঠদান পদ্ধতি, অভিজ্ঞ শিক্ষকমণ্ডলী এবং নৈতিক শিক্ষার সমন্বয়ে আমরা প্রতিটি শিশুকে আগামীর যোগ্য নাগরিক হিসেবে গড়ে তুলি।
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/admission"
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold px-7 py-3.5 rounded-xl text-lg shadow-lg hover:shadow-amber-400/30 transition transform hover:-translate-y-0.5"
              >
                অনলাইনে আবেদন করুন
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/status"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold px-7 py-3.5 rounded-xl text-lg transition"
              >
                আবেদন যাচাই করুন
              </Link>
            </div>
          </FadeUp>

          <div className="lg:col-span-5 relative hidden sm:block">
            <FloatingItem duration={4.5} yOffset={10}>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-7 rounded-3xl shadow-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-amber-400 text-slate-900 rounded-2xl flex items-center justify-center shadow-md">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">Islamic Bright School</h3>
                    <p className="text-emerald-200 text-sm">নৈতিকতা ও আধুনিকতার সমন্বয়</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-700/40">
                    <p className="text-3xl font-bold text-amber-300">১০০%</p>
                    <p className="text-xs text-emerald-100 mt-1">নিরাপদ ও যত্নশীল পরিবেশ</p>
                  </div>
                  <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-700/40">
                    <p className="text-3xl font-bold text-amber-300">প্লে - ৫ম</p>
                    <p className="text-xs text-emerald-100 mt-1">ডিজিটাল ক্লাসরুম সুবিধা</p>
                  </div>
                </div>
              </div>
            </FloatingItem>

            <FloatingItem
              duration={3.2}
              yOffset={8}
              className="absolute -bottom-6 -left-6 bg-white text-slate-900 px-5 py-3 rounded-2xl shadow-xl flex items-center gap-2.5 border border-emerald-100"
            >
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span className="font-bold text-sm">অভিভাবকদের প্রথম পছন্দ</span>
            </FloatingItem>
          </div>
        </div>
      </section>

      {/* ২. স্কুলের মূল বৈশিষ্ট্য */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FadeUp delay={0.1}>
            <HoverCard className="bg-white p-7 rounded-2xl shadow-md border border-slate-100 flex items-start gap-4 h-full">
              <div className="bg-emerald-100 text-emerald-700 p-3.5 rounded-xl shrink-0">
                <Users className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">অভিজ্ঞ শিক্ষকমণ্ডলী</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  প্রশিক্ষণপ্রাপ্ত ও স্নেহশীল শিক্ষকদের নিবিড় তত্ত্বাবধানে প্রতিটি শিক্ষার্থীর যত্ন নেওয়া হয়।
                </p>
              </div>
            </HoverCard>
          </FadeUp>

          <FadeUp delay={0.2}>
            <HoverCard className="bg-white p-7 rounded-2xl shadow-md border border-slate-100 flex items-start gap-4 h-full">
              <div className="bg-amber-100 text-amber-700 p-3.5 rounded-xl shrink-0">
                <BookOpen className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">আধুনিক ও ডিজিটাল পাঠদান</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  মুখস্থ বিদ্যার পরিবর্তে হাতে-কলমে ও মাল্টিমিডিয়ার মাধ্যমে সহজবোধ্য পাঠদান ব্যবস্থা।
                </p>
              </div>
            </HoverCard>
          </FadeUp>

          <FadeUp delay={0.3}>
            <HoverCard className="bg-white p-7 rounded-2xl shadow-md border border-slate-100 flex items-start gap-4 h-full">
              <div className="bg-sky-100 text-sky-700 p-3.5 rounded-xl shrink-0">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-1">নৈতিক ও সহশিক্ষা কার্যক্রম</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  পড়াশোনার পাশাপাশি ইসলামিক আদব-কায়দা, চিত্রাঙ্কন ও খেলাধুলার বিশেষ ব্যবস্থা।
                </p>
              </div>
            </HoverCard>
          </FadeUp>
        </div>
      </section>

      {/* ৩. লাইভ নোটিশ বোর্ড সেকশন */}
      <section id="notices" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <FadeUp className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-600 font-bold text-sm uppercase tracking-wider mb-1">
              <Bell className="w-4 h-4" />
              <span>সর্বশেষ আপডেট</span>
            </div>
            <h2 className="text-3xl font-bold text-slate-900">স্কুল নোটিশ বোর্ড</h2>
          </div>
          <p className="text-slate-500 text-sm">
            স্কুলের পরীক্ষা, ছুটি ও ভর্তি সংক্রান্ত সকল ঘোষণা এখানে প্রকাশিত হয়
          </p>
        </FadeUp>

        {notices.length === 0 ? (
          <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-12 text-center">
            <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-slate-700">এখনো কোনো নোটিশ প্রকাশিত হয়নি</h3>
            <p className="text-slate-500 text-sm mt-1">
              অ্যাডমিন প্যানেল থেকে নতুন নোটিশ যোগ করলে তা এখানে দেখা যাবে।
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notices.map((notice, index) => (
              <FadeUp key={notice._id} delay={index * 0.1}>
                <HoverCard className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg border border-slate-200/80 transition flex flex-col justify-between h-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                        {notice.category}
                      </span>
                      {notice.isImportant && (
                        <span className="bg-rose-100 text-rose-700 text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
                          জরুরি
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-slate-800 mb-2 leading-snug">
                      {notice.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                      {notice.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>
                      প্রকাশিত:{" "}
                      {new Date(notice.createdAt).toLocaleDateString("bn-BD", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </HoverCard>
              </FadeUp>
            ))}
          </div>
        )}
      </section>

      {/* ৩.৫ প্রিন্সিপালের বাণী (Principal's Message) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <FadeUp>
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-32 h-32 rounded-full bg-emerald-100 border-4 border-emerald-600 flex items-center justify-center text-emerald-800 font-bold text-3xl shadow-md mb-4">
                অধ্যক্ষ
              </div>
              <h3 className="text-xl font-bold text-slate-900">প্রধান শিক্ষক / অধ্যক্ষ</h3>
              <p className="text-sm text-emerald-600 font-semibold">Islamic Bright School</p>
            </div>

            <div className="lg:col-span-8">
              <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-3">
                অধ্যক্ষের বাণী
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4">
                “সুশিক্ষা ও নৈতিক মূল্যবোধই একটি শিশুর প্রকৃত সম্পদ”
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                প্রিয় অভিভাবকবৃন্দ, আসসালামু আলাইকুম। প্রতিটি শিশুই অসীম সম্ভাবনা নিয়ে জন্মগ্রহণ করে। আমাদের লক্ষ্য হলো আনন্দময় পরিবেশে আধুনিক সাধারণ শিক্ষার পাশাপাশি ইসলামিক আদব-কায়দা ও নৈতিকতার বীজ তাদের হৃদয়ে বপন করা—যাতে তারা বড় হয়ে দেশ ও জাতির গর্ব হতে পারে।
              </p>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-emerald-700 font-bold hover:underline"
              >
                আমাদের ক্যাম্পাসের ছবি দেখুন →
              </Link>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ৪. ভর্তি আহ্বান (CTA Banner) */}
      <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              আপনার সন্তানকে আজই ভর্তি করাতে চান?
            </h2>
            <p className="text-slate-600 mb-5">
              ঘরে বসেই মাত্র ২ মিনিটে অনলাইনে ভর্তির প্রাথমিক আবেদন সম্পন্ন করুন। আবেদন জমা দেওয়ার পর স্কুল অফিস থেকে আপনার সাথে যোগাযোগ করা হবে।
            </p>
            <div className="flex flex-wrap gap-4 text-sm font-medium text-emerald-800">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> সহজ অনলাইন ফর্ম
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> কোনো আবেদন ফি নেই
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> দ্রুত কনফার্মেশন
              </span>
            </div>
          </div>

          <Link
            href="/admission"
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-4 rounded-xl shadow-md transition shrink-0 text-lg"
          >
            ভর্তি ফর্ম পূরণ করুন →
          </Link>
        </div>
      </FadeUp>
    </div>
  );
}
