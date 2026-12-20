"use client";
import { useState } from "react";
import {
  UserPlus,
  Upload,
  CheckCircle2,
  AlertCircle,
  Loader2,
  FileText,
} from "lucide-react";

export default function AdmissionPage() {
  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    motherName: "",
    dateOfBirth: "",
    className: "শিশু শ্রেণি (Play)",
    phone: "",
    address: "",
    photoUrl: "",
  });

  const [photoFile, setPhotoFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: "", text: "" });

  const classes = [
    "শিশু শ্রেণি (Play)",
    "প্রথম শ্রেণি",
    "দ্বিতীয় শ্রেণি",
    "তৃতীয় শ্রেণি",
    "চতুর্থ শ্রেণি",
    "পঞ্চম শ্রেণি",
  ];

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMsg({ type: "", text: "" });

    try {
      let uploadedPhotoUrl = "";

      if (photoFile) {
        const imgData = new FormData();
        imgData.append("file", photoFile);

        const uploadRes = await fetch("/api/upload", {
          method: "POST",
          body: imgData,
        });
        const uploadResult = await uploadRes.json();

        if (!uploadResult.success) {
          throw new Error("ছবি আপলোড করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।");
        }
        uploadedPhotoUrl = uploadResult.url;
      }

      const res = await fetch("/api/admissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, photoUrl: uploadedPhotoUrl }),
      });

      const data = await res.json();

      if (data.success) {
        setStatusMsg({ type: "success", text: data.message });
        setFormData({
          studentName: "",
          fatherName: "",
          motherName: "",
          dateOfBirth: "",
          className: "শিশু শ্রেণি (Play)",
          phone: "",
          address: "",
          photoUrl: "",
        });
        setPhotoFile(null);
      } else {
        setStatusMsg({ type: "error", text: data.message });
      }
    } catch (error) {
      setStatusMsg({ type: "error", text: error.message || "কিছু একটা ভুল হয়েছে!" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-100 text-emerald-700 rounded-2xl mb-4">
          <UserPlus className="w-7 h-7" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
          অনলাইন ভর্তি আবেদন ফর্ম
        </h1>
        <p className="text-slate-600 mt-2">
          Islamic Bright School • সঠিক তথ্য দিয়ে নিচের ফর্মটি পূরণ করুন
        </p>
      </div>

      {statusMsg.text && (
        <div
          className={`mb-6 p-4 rounded-xl flex items-start gap-3 border ${
            statusMsg.type === "success"
              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
              : "bg-rose-50 border-rose-300 text-rose-800"
          }`}
        >
          {statusMsg.type === "success" ? (
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
          )}
          <p className="font-medium">{statusMsg.text}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-slate-200 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              শিক্ষার্থীর পূর্ণ নাম *
            </label>
            <input
              type="text"
              name="studentName"
              required
              value={formData.studentName}
              onChange={handleChange}
              placeholder="যেমন: আব্দুল্লাহ আল মামুন"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              ভর্তি ইচ্ছুক শ্রেণি *
            </label>
            <select
              name="className"
              value={formData.className}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600 bg-white"
            >
              {classes.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              পিতার নাম *
            </label>
            <input
              type="text"
              name="fatherName"
              required
              value={formData.fatherName}
              onChange={handleChange}
              placeholder="পিতার নাম লিখুন"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              মাতার নাম *
            </label>
            <input
              type="text"
              name="motherName"
              required
              value={formData.motherName}
              onChange={handleChange}
              placeholder="মাতার নাম লিখুন"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              জন্ম তারিখ *
            </label>
            <input
              type="date"
              name="dateOfBirth"
              required
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">
              অভিভাবকের মোবাইল নম্বর *
            </label>
            <input
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="017XXXXXXXX"
              className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            বর্তমান ঠিকানা *
          </label>
          <textarea
            name="address"
            rows="3"
            required
            value={formData.address}
            onChange={handleChange}
            placeholder="গ্রাম/মহল্লা, ডাকঘর, উপজেলা, জেলা"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
          ></textarea>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            শিক্ষার্থীর পাসপোর্ট সাইজ ছবি (ঐচ্ছিক)
          </label>
          <label className="flex items-center justify-center gap-3 w-full p-4 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-emerald-500 hover:bg-emerald-50/40 transition">
            <Upload className="w-5 h-5 text-emerald-600" />
            <span className="text-sm text-slate-600 font-medium">
              {photoFile ? photoFile.name : "ছবি সিলেক্ট করতে এখানে ক্লিক করুন"}
            </span>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPhotoFile(e.target.files[0])}
              className="hidden"
            />
          </label>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-400 text-white font-bold py-4 rounded-xl text-lg shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              আবেদন জমা হচ্ছে, অপেক্ষা করুন...
            </>
          ) : (
            <>
              <FileText className="w-5 h-5" />
              আবেদন জমা দিন
            </>
          )}
        </button>
      </form>
    </div>
  );
}
