"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  Search,
  CheckCircle2,
  Clock,
  XCircle,
  Phone,
  Calendar,
  GraduationCap,
  Loader2,
} from "lucide-react";

export default function AdmissionStatusPage() {
  const [phone, setPhone] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!phone.trim()) {
      return toast.error("অভিভাবকের মোবাইল নম্বর লিখুন!");
    }

    setLoading(true);
    setSearched(false);
    setResults([]);

    try {
      const res = await fetch("/api/admissions/status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone }),
      });

      const data = await res.json();

      if (data.success) {
        setResults(data.data);
        toast.success(`${data.data.length}টি আবেদন পাওয়া গেছে!`);
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("সার্ভারের সাথে সংযোগ দেওয়া যায়নি।");
    } finally {
      setLoading(false);
      setSearched(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      {/* হেডার */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl mb-4">
          <Search className="w-7 h-7" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
          ভর্তি আবেদনের অবস্থা (Status) যাচাই
        </h1>
        <p className="text-slate-600 mt-2">
          আবেদনের সময় ব্যবহৃত অভিভাবকের মোবাইল নম্বর দিয়ে বর্তমান অবস্থা দেখুন
        </p>
      </motion.div>

      {/* সার্চ বক্স */}
      <motion.form
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSearch}
        className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-200 mb-8"
      >
        <label className="block text-sm font-bold text-slate-700 mb-2">
          অভিভাবকের মোবাইল নম্বর *
        </label>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-grow">
            <Phone className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="যেমন: 017XXXXXXXX"
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 text-lg"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white font-bold px-8 py-3 rounded-xl shadow-sm transition flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" /> খোঁজা হচ্ছে...
              </>
            ) : (
              <>
                <Search className="w-5 h-5" /> যাচাই করুন
              </>
            )}
          </button>
        </div>
      </motion.form>

      {/* ফলাফল প্রদর্শন */}
      {results.length > 0 && (
        <div className="space-y-4">
          {results.map((item, idx) => (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
            >
              <div className="flex items-center gap-4">
                {item.photoUrl ? (
                  <Image
                    src={item.photoUrl}
                    alt={item.studentName}
                    width={72}
                    height={72}
                    className="w-18 h-18 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-8 h-8" />
                  </div>
                )}

                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {item.studentName}
                  </h3>
                  <p className="text-sm text-slate-600">
                    পিতা: <strong>{item.fatherName}</strong> • শ্রেণি:{" "}
                    <span className="text-emerald-700 font-semibold">{item.className}</span>
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                    <Calendar className="w-3.5 h-3.5" />
                    আবেদনের তারিখ:{" "}
                    {new Date(item.createdAt).toLocaleDateString("bn-BD", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {/* স্ট্যাটাস ব্যাজ */}
              <div className="self-end sm:self-center">
                {item.status === "Approved" && (
                  <div className="flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-xl font-bold text-sm border border-emerald-200">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ভর্তি অনুমোদিত (Approved)
                  </div>
                )}

                {item.status === "Pending" && (
                  <div className="flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-xl font-bold text-sm border border-amber-200">
                    <Clock className="w-5 h-5 text-amber-600" />
                    অপেক্ষমাণ (Pending)
                  </div>
                )}

                {item.status === "Rejected" && (
                  <div className="flex items-center gap-2 bg-rose-100 text-rose-800 px-4 py-2 rounded-xl font-bold text-sm border border-rose-200">
                    <XCircle className="w-5 h-5 text-rose-600" />
                    বাতিলকৃত (Rejected)
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {searched && results.length === 0 && (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center text-slate-500">
          সঠিক মোবাইল নম্বর দিয়ে আবার চেষ্টা করুন অথবা স্কুল অফিসে যোগাযোগ করুন।
        </div>
      )}
    </div>
  );
}
