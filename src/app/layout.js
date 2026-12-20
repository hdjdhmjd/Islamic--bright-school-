import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SchoolChatbot from "@/components/SchoolChatbot";
import { Toaster } from "react-hot-toast";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "Islamic Bright School | আধুনিক ও নৈতিক প্রাথমিক বিদ্যালয়",
    template: "%s | Islamic Bright School",
  },
  description:
    "Islamic Bright School - ঝিনাইদহ ও বাংলাদেশের অন্যতম সেরা আধুনিক ও ইসলামিক নৈতিক প্রাথমিক বিদ্যালয়। শিশু থেকে ৫ম শ্রেণি পর্যন্ত অনলাইন ভর্তি চলছে।",
  keywords: [
    "Islamic Bright School",
    "Primary School Jhenaidah",
    "Best Islamic Primary School Bangladesh",
    "প্রাথমিক বিদ্যালয় ভর্তি",
    "ইসলামিক ব্রাইট স্কুল",
  ],
  openGraph: {
    title: "Islamic Bright School | আধুনিক ও নৈতিক প্রাথমিক বিদ্যালয়",
    description: "আনন্দময় পরিবেশ ও নৈতিক শিক্ষার সমন্বয়ে গড়ে উঠুক আপনার সন্তানের উজ্জ্বল ভবিষ্যৎ।",
    type: "website",
    locale: "bn_BD",
  },
};

export default function RootLayout({ children }) {
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "ElementarySchool",
    name: "Islamic Bright School",
    description: "আধুনিক ও ইসলামিক নৈতিক প্রাথমিক বিদ্যালয়",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jhenaidah",
      addressRegion: "Khulna",
      addressCountry: "BD",
    },
  };

  return (
    <html lang="bn" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schoolSchema) }}
        />
      </head>
      <body className={`${hindSiliguri.className} bg-slate-50 text-slate-800 flex flex-col min-h-screen`}>
        <Toaster position="top-center" reverseOrder={false} />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
        <SchoolChatbot />
      </body>
    </html>
  );
}
