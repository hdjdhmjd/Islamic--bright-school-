"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import {
  ShieldCheck,
  Bell,
  UserPlus,
  Users,
  Camera,
  Trash2,
  CheckCircle,
  XCircle,
  LogOut,
  PlusCircle,
  Upload,
  Phone,
  MapPin,
  Search,
} from "lucide-react";

export default function AdminDashboard() {
  const [pin, setPin] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("admissions");
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // ডাটা স্টেট
  const [admissions, setAdmissions] = useState([]);
  const [notices, setNotices] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [gallery, setGallery] = useState([]);

  // ফর্ম স্টেট
  const [noticeForm, setNoticeForm] = useState({
    title: "",
    description: "",
    category: "সাধারণ",
    isImportant: false,
  });

  const [teacherForm, setTeacherForm] = useState({
    name: "",
    designation: "",
    subject: "সকল বিষয়",
    qualification: "",
    phone: "",
  });
  const [teacherPhoto, setTeacherPhoto] = useState(null);

  const [galleryForm, setGalleryForm] = useState({
    title: "",
    category: "ক্যাম্পাস",
  });
  const [galleryPhoto, setGalleryPhoto] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pin }),
      });
      const data = await res.json();

      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem("school_admin_pin", pin);
        toast.success("অ্যাডমিন প্যানেলে স্বাগতম!");
        fetchAllData(pin);
      } else {
        toast.error(data.message);
      }
    } catch {
      toast.error("সার্ভারের সাথে সংযোগ দেওয়া যায়নি");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedPin = sessionStorage.getItem("school_admin_pin");
    if (savedPin) {
      setPin(savedPin);
      setIsAuthenticated(true);
      fetchAllData(savedPin);
    }
  }, []);

  const fetchAllData = async (adminPin) => {
    try {
      const [admRes, notRes, tchRes, galRes] = await Promise.all([
        fetch("/api/admissions", { headers: { "x-admin-pin": adminPin } }),
        fetch("/api/notices"),
        fetch("/api/teachers"),
        fetch("/api/gallery"),
      ]);

      const [admData, notData, tchData, galData] = await Promise.all([
        admRes.json(),
        notRes.json(),
        tchRes.json(),
        galRes.json(),
      ]);

      if (admData.success) setAdmissions(admData.data);
      if (notData.success) setNotices(notData.data);
      if (tchData.success) setTeachers(tchData.data);
      if (galData.success) setGallery(galData.data);
    } catch (error) {
      console.error("Data fetch error:", error);
    }
  };

  // ভর্তির স্ট্যাটাস আপডেট
  const updateAdmissionStatus = async (id, status) => {
    const res = await fetch(`/api/admissions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", "x-admin-pin": pin },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (data.success) {
      toast.success(`আবেদনটি ${status} করা হয়েছে!`);
      fetchAllData(pin);
    } else {
      toast.error(data.message);
    }
  };

  const deleteAdmission = async (id) => {
    if (!confirm("আবেদনটি মুছে ফেলতে চান?")) return;
    const res = await fetch(`/api/admissions/${id}`, {
      method: "DELETE",
      headers: { "x-admin-pin": pin },
    });
    const data = await res.json();
    if (data.success) {
      toast.success("আবেদন মুছে ফেলা হয়েছে");
      fetchAllData(pin);
    }
  };

  // নতুন নোটিশ প্রকাশ
  const handleAddNotice = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-pin": pin },
        body: JSON.stringify(noticeForm),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("নোটিশ প্রকাশিত হয়েছে!");
        setNoticeForm({ title: "", description: "", category: "সাধারণ", isImportant: false });
        fetchAllData(pin);
      } else {
        toast.error(data.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteNotice = async (id) => {
    if (!confirm("নোটিশটি ডিলিট করতে চান?")) return;
    const res = await fetch(`/api/notices/${id}`, {
      method: "DELETE",
      headers: { "x-admin-pin": pin },
    });
    const data = await res.json();
    if (data.success) {
      toast.success("নোটিশ মুছে ফেলা হয়েছে");
      fetchAllData(pin);
    }
  };

  // নতুন শিক্ষক যুক্ত করা
  const handleAddTeacher = async (e) => {
    e.preventDefault();
    if (!teacherPhoto) return toast.error("শিক্ষকের ছবি সিলেক্ট করুন");

    setLoading(true);
    try {
      const imgData = new FormData();
      imgData.append("file", teacherPhoto);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: imgData });
      const uploadResult = await uploadRes.json();

      if (!uploadResult.success) return toast.error("ছবি আপলোড ব্যর্থ হয়েছে!");

      const res = await fetch("/api/teachers", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-pin": pin },
        body: JSON.stringify({ ...teacherForm, photoUrl: uploadResult.url }),
      });
      const data = await res.json();

      if (data.success) {
        toast.success("শিক্ষকের প্রোফাইল যুক্ত হয়েছে!");
        setTeacherForm({ name: "", designation: "", subject: "সকল বিষয়", qualification: "", phone: "" });
        setTeacherPhoto(null);
        fetchAllData(pin);
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteTeacher = async (id) => {
    if (!confirm("শিক্ষকের তথ্য মুছে ফেলতে চান?")) return;
    const res = await fetch(`/api/teachers/${id}`, {
      method: "DELETE",
      headers: { "x-admin-pin": pin },
    });
    const data = await res.json();
    if (data.success) {
      toast.success("শিক্ষকের তথ্য মুছে ফেলা হয়েছে");
      fetchAllData(pin);
    }
  };

  // নতুন গ্যালারি ছবি যুক্ত করা
  const handleAddGallery = async (e) => {
    e.preventDefault();
    if (!galleryPhoto) return toast.error("একটি ছবি সিলেক্ট করুন");

    setLoading(true);
    try {
      const imgData = new FormData();
      imgData.append("file", galleryPhoto);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: imgData });
      const uploadResult = await uploadRes.json();

      if (!uploadResult.success) return toast.error("ছবি আপলোড ব্যর্থ হয়েছে!");

      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-admin-pin": pin },
        body: JSON.stringify({ ...galleryForm, imageUrl: uploadResult.url }),
      });
      const data = await res.json();

      if (data.success) {
        toast.success("গ্যালারিতে ছবি যুক্ত হয়েছে!");
        setGalleryForm({ title: "", category: "ক্যাম্পাস" });
        setGalleryPhoto(null);
        fetchAllData(pin);
      }
    } finally {
      setLoading(false);
    }
  };

  const deleteGallery = async (id) => {
    if (!confirm("ছবিটি গ্যালারি থেকে মুছে ফেলতে চান?")) return;
    const res = await fetch(`/api/gallery/${id}`, {
      method: "DELETE",
      headers: { "x-admin-pin": pin },
    });
    const data = await res.json();
    if (data.success) {
      toast.success("ছবি মুছে ফেলা হয়েছে");
      fetchAllData(pin);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("school_admin_pin");
    setIsAuthenticated(false);
    setPin("");
    toast.success("লগআউট সম্পন্ন হয়েছে");
  };

  // ফিল্টার করা ভর্তির আবেদন
  const filteredAdmissions = admissions.filter(
    (a) =>
      a.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.phone.includes(searchQuery) ||
      a.className.includes(searchQuery)
  );

  if (!isAuthenticated) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-md border border-slate-200 text-center">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-9 h-9" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">অ্যাডমিন ও টিচার প্যানেল</h1>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            Islamic Bright School • প্রবেশ করতে গোপন পিন দিন
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              required
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="গোপন পিন লিখুন (যেমন: 2026)"
              className="w-full px-4 py-3.5 text-center text-lg tracking-widest rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition cursor-pointer"
            >
              {loading ? "যাচাই হচ্ছে..." : "প্রবেশ করুন"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* টপ বার */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Islamic Bright School — কন্ট্রোল ড্যাশবোর্ড
          </h1>
          <p className="text-sm text-slate-500">
            ভর্তির আবেদন, নোটিশ বোর্ড, শিক্ষক এবং ফটো গ্যালারি পরিচালনা করুন
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold px-4 py-2.5 rounded-xl text-sm transition self-start cursor-pointer"
        >
          <LogOut className="w-4 h-4" /> লগআউট
        </button>
      </div>

      {/* নেভিগেশন ট্যাব */}
      <div className="flex flex-wrap gap-3 mb-8">
        <button
          onClick={() => setActiveTab("admissions")}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition cursor-pointer ${
            activeTab === "admissions"
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
          }`}
        >
          <UserPlus className="w-4 h-4" />
          ভর্তির আবেদন ({admissions.length})
        </button>

        <button
          onClick={() => setActiveTab("notices")}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition cursor-pointer ${
            activeTab === "notices"
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
          }`}
        >
          <Bell className="w-4 h-4" />
          নোটিশ বোর্ড ({notices.length})
        </button>

        <button
          onClick={() => setActiveTab("teachers")}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition cursor-pointer ${
            activeTab === "teachers"
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
          }`}
        >
          <Users className="w-4 h-4" />
          শিক্ষকমণ্ডলী ({teachers.length})
        </button>

        <button
          onClick={() => setActiveTab("gallery")}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition cursor-pointer ${
            activeTab === "gallery"
              ? "bg-emerald-600 text-white shadow-sm"
              : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
          }`}
        >
          <Camera className="w-4 h-4" />
          ফটো গ্যালারি ({gallery.length})
        </button>
      </div>

      {/* ট্যাব ১: ভর্তির আবেদনসমূহ */}
      {activeTab === "admissions" && (
        <div className="space-y-4">
          {/* সার্চ বক্স */}
          <div className="relative max-w-md mb-4">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="নাম, মোবাইল নম্বর বা শ্রেণি লিখে খুঁজুন..."
              className="w-full pl-10 pr-4 py-2.5 bg-white rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-emerald-600"
            />
          </div>

          {filteredAdmissions.length === 0 ? (
            <div className="bg-white p-12 rounded-2xl text-center border border-slate-200 text-slate-500">
              কোনো ভর্তির আবেদন পাওয়া যায়নি।
            </div>
          ) : (
            filteredAdmissions.map((adm) => (
              <div
                key={adm._id}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col lg:flex-row justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  {adm.photoUrl ? (
                    <Image
                      src={adm.photoUrl}
                      alt={adm.studentName}
                      width={80}
                      height={80}
                      className="w-20 h-20 rounded-xl object-cover border border-slate-200 shrink-0"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 text-xs text-center shrink-0">
                      ছবি নেই
                    </div>
                  )}

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="text-xl font-bold text-slate-900">{adm.studentName}</h3>
                      <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-2.5 py-0.5 rounded-full border border-emerald-200">
                        {adm.className}
                      </span>
                      <span
                        className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                          adm.status === "Approved"
                            ? "bg-green-100 text-green-700"
                            : adm.status === "Rejected"
                            ? "bg-rose-100 text-rose-700"
                            : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {adm.status}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600">
                      পিতা: <strong>{adm.fatherName}</strong> • মাতা: <strong>{adm.motherName}</strong> • জন্ম তারিখ: {adm.dateOfBirth}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-2 text-sm text-slate-600">
                      <span className="flex items-center gap-1">
                        <Phone className="w-4 h-4 text-emerald-600" /> {adm.phone}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4 text-emerald-600" /> {adm.address}
                      </span>
                    </div>
                  </div>
                </div>

                {/* অ্যাকশন বাটন */}
                <div className="flex items-center gap-2 self-end lg:self-center shrink-0">
                  <button
                    onClick={() => updateAdmissionStatus(adm._id, "Approved")}
                    className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-lg text-sm font-semibold cursor-pointer"
                  >
                    <CheckCircle className="w-4 h-4" /> Approve
                  </button>
                  <button
                    onClick={() => updateAdmissionStatus(adm._id, "Rejected")}
                    className="flex items-center gap-1 bg-amber-500 hover:bg-amber-600 text-white px-3.5 py-2 rounded-lg text-sm font-semibold cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" /> Reject
                  </button>
                  <button
                    onClick={() => deleteAdmission(adm._id)}
                    className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg cursor-pointer"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ট্যাব ২: নোটিশ বোর্ড ম্যানেজমেন্ট */}
      {activeTab === "notices" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form
            onSubmit={handleAddNotice}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4 h-fit"
          >
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-600" /> নতুন নোটিশ প্রকাশ করুন
            </h2>

            <div>
              <label className="block text-sm font-semibold mb-1">নোটিশের শিরোনাম *</label>
              <input
                type="text"
                required
                value={noticeForm.title}
                onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                placeholder="যেমন: বার্ষিক পরীক্ষার সময়সূচি"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">ক্যাটাগরি</label>
              <select
                value={noticeForm.category}
                onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white"
              >
                <option value="সাধারণ">সাধারণ</option>
                <option value="পরীক্ষা">পরীক্ষা</option>
                <option value="ছুটি">ছুটি</option>
                <option value="ভর্তি">ভর্তি</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">বিস্তারিত বিবরণ *</label>
              <textarea
                rows="4"
                required
                value={noticeForm.description}
                onChange={(e) => setNoticeForm({ ...noticeForm, description: e.target.value })}
                placeholder="নোটিশের বিস্তারিত লিখুন..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              ></textarea>
            </div>

            <label className="flex items-center gap-2 text-sm font-semibold text-rose-600 cursor-pointer">
              <input
                type="checkbox"
                checked={noticeForm.isImportant}
                onChange={(e) => setNoticeForm({ ...noticeForm, isImportant: e.target.checked })}
                className="w-4 h-4"
              />
              জরুরি নোটিশ হিসেবে হাইলাইট করুন
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition cursor-pointer"
            >
              {loading ? "প্রকাশ হচ্ছে..." : "নোটিশ প্রকাশ করুন"}
            </button>
          </form>

          <div className="lg:col-span-2 space-y-4">
            {notices.map((n) => (
              <div
                key={n._id}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex justify-between items-start gap-4"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full">
                      {n.category}
                    </span>
                    {n.isImportant && (
                      <span className="text-xs font-bold bg-rose-100 text-rose-700 px-2 py-0.5 rounded-full">
                        জরুরি
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-slate-900">{n.title}</h3>
                  <p className="text-sm text-slate-600 mt-1 whitespace-pre-line">{n.description}</p>
                </div>
                <button
                  onClick={() => deleteNotice(n._id)}
                  className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ট্যাব ৩: শিক্ষকমণ্ডলী ম্যানেজমেন্ট */}
      {activeTab === "teachers" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form
            onSubmit={handleAddTeacher}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4 h-fit"
          >
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-600" /> নতুন শিক্ষক যুক্ত করুন
            </h2>

            <input
              type="text"
              required
              placeholder="শিক্ষকের নাম *"
              value={teacherForm.name}
              onChange={(e) => setTeacherForm({ ...teacherForm, name: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
            <input
              type="text"
              required
              placeholder="পদবী (যেমন: প্রধান শিক্ষক) *"
              value={teacherForm.designation}
              onChange={(e) => setTeacherForm({ ...teacherForm, designation: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
            <input
              type="text"
              placeholder="পাঠদানের বিষয় (যেমন: গণিত ও ইংরেজি)"
              value={teacherForm.subject}
              onChange={(e) => setTeacherForm({ ...teacherForm, subject: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
            <input
              type="text"
              placeholder="শিক্ষাগত যোগ্যতা (যেমন: এম.এ, বি.এড)"
              value={teacherForm.qualification}
              onChange={(e) => setTeacherForm({ ...teacherForm, qualification: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />
            <input
              type="tel"
              placeholder="মোবাইল নম্বর"
              value={teacherForm.phone}
              onChange={(e) => setTeacherForm({ ...teacherForm, phone: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
            />

            <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-emerald-500 text-sm text-slate-600">
              <Upload className="w-4 h-4 text-emerald-600" />
              <span>{teacherPhoto ? teacherPhoto.name : "শিক্ষকের ছবি সিলেক্ট করুন *"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setTeacherPhoto(e.target.files[0])}
                className="hidden"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition cursor-pointer"
            >
              {loading ? "যুক্ত হচ্ছে..." : "শিক্ষক যুক্ত করুন"}
            </button>
          </form>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {teachers.map((t) => (
              <div
                key={t._id}
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={t.photoUrl}
                    alt={t.name}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <h3 className="font-bold text-slate-900">{t.name}</h3>
                    <p className="text-xs font-semibold text-emerald-600">{t.designation}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{t.subject}</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteTeacher(t._id)}
                  className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ট্যাব ৪: ফটো গ্যালারি ম্যানেজমেন্ট */}
      {activeTab === "gallery" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form
            onSubmit={handleAddGallery}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4 h-fit"
          >
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <PlusCircle className="w-5 h-5 text-emerald-600" /> গ্যালারিতে ছবি যুক্ত করুন
            </h2>

            <div>
              <label className="block text-sm font-semibold mb-1">ছবির শিরোনাম *</label>
              <input
                type="text"
                required
                placeholder="যেমন: বার্ষিক ক্রীড়া প্রতিযোগিতা ২০২৬"
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold mb-1">ক্যাটাগরি</label>
              <select
                value={galleryForm.category}
                onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white"
              >
                <option value="ক্যাম্পাস">ক্যাম্পাস</option>
                <option value="অনুষ্ঠান">অনুষ্ঠান</option>
                <option value="ক্লাসরুম">ক্লাসরুম</option>
                <option value="খেলাধুলা">খেলাধুলা</option>
              </select>
            </div>

            <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-emerald-500 text-sm text-slate-600">
              <Upload className="w-4 h-4 text-emerald-600" />
              <span>{galleryPhoto ? galleryPhoto.name : "ছবি সিলেক্ট করুন *"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setGalleryPhoto(e.target.files[0])}
                className="hidden"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl transition cursor-pointer"
            >
              {loading ? "আপলোড হচ্ছে..." : "ছবি আপলোড করুন"}
            </button>
          </form>

          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {gallery.map((item) => (
              <div
                key={item._id}
                className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <Image
                    src={item.imageUrl}
                    alt={item.title}
                    width={64}
                    height={64}
                    className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                  />
                  <div>
                    <span className="text-[11px] font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                    <h3 className="font-bold text-slate-900 mt-1">{item.title}</h3>
                  </div>
                </div>
                <button
                  onClick={() => deleteGallery(item._id)}
                  className="p-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
