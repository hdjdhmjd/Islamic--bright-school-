"use client";
import { useState } from "react";
import Link from "next/link";
import { GraduationCap, Menu, X, ShieldCheck } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "হোম", href: "/" },
    { name: "নোটিশ বোর্ড", href: "/#notices" },
    { name: "শিক্ষকমণ্ডলী", href: "/teachers" },
    { name: "গ্যালারি", href: "/gallery" },
    { name: "অনলাইন ভর্তি", href: "/admission" },
    { name: "আবেদন যাচাই", href: "/status" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-emerald-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-emerald-600 text-white p-2.5 rounded-xl shadow-md group-hover:bg-emerald-700 transition">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-800 leading-tight">
                Islamic Bright School
              </h1>
              <p className="text-xs text-emerald-600 font-medium">
                আধুনিক ও নৈতিক প্রাথমিক বিদ্যালয়
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-slate-600 hover:text-emerald-600 font-semibold text-base transition"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/admin"
              className="flex items-center gap-1.5 bg-slate-900 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-sm"
            >
              <ShieldCheck className="w-4 h-4" />
              অ্যাডমিন প্যানেল
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-700 hover:text-emerald-600 p-2"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-6 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-600"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-base font-semibold bg-slate-900 text-white mt-2"
          >
            <ShieldCheck className="w-5 h-5" />
            অ্যাডমিন প্যানেল
          </Link>
        </div>
      )}
    </nav>
  );
}
