import Link from "next/link";
import { GraduationCap, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* স্কুলের তথ্য */}
        <div>
          <div className="flex items-center gap-2.5 text-white mb-4">
            <GraduationCap className="w-7 h-7 text-emerald-400" />
            <span className="text-xl font-bold">Islamic Bright School</span>
          </div>
          <p className="text-sm text-slate-400 leading-relaxed">
            শিশুদের মেধা, নৈতিকতা ও সৃজনশীলতা বিকাশে একটি আদর্শ ও আধুনিক প্রাথমিক শিক্ষা প্রতিষ্ঠান। আমরা প্রতিটি শিশুকে যত্নসহকারে গড়ে তুলি।
          </p>
        </div>

        {/* প্রয়োজনীয় লিংক */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">গুরুত্বপূর্ণ লিংক</h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link href="/" className="hover:text-emerald-400 transition">হোম পেজ</Link>
            </li>
            <li>
              <Link href="/admission" className="hover:text-emerald-400 transition">অনলাইন ভর্তি আবেদন</Link>
            </li>
            <li>
              <Link href="/teachers" className="hover:text-emerald-400 transition">আমাদের শিক্ষকমণ্ডলী</Link>
            </li>
            <li>
              <Link href="/admin" className="hover:text-emerald-400 transition">অ্যাডমিন লগইন</Link>
            </li>
          </ul>
        </div>

        {/* যোগাযোগ */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">যোগাযোগের ঠিকানা</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              <span>কলেজ রোড, সদর, বাংলাদেশ</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>+৮৮০ ১৭০০-০০০০০০</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>info@islamicbrightschool.edu.bd</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Islamic Bright School। সর্বস্বত্ব সংরক্ষিত।
      </div>
    </footer>
  );
}
