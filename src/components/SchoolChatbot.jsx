"use client";
import { useState } from "react";
import { MessageCircle, X, Send, Bot, PhoneCall } from "lucide-react";

export default function SchoolChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "আসসালামু আলাইকুম! Islamic Bright School-এ স্বাগতম। আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
    },
  ]);

  const quickQuestions = [
    "ভর্তি হতে কী কী লাগে?",
    "কোন শ্রেণি পর্যন্ত পড়ানো হয়?",
    "স্কুলের ঠিকানা ও সময়সূচি?",
    "আবেদন যাচাই করব কীভাবে?",
  ];

  const getBotReply = (question) => {
    const q = question.toLowerCase();
    if (q.includes("ভর্তি") || q.includes("লাগে") || q.includes("admission")) {
      return "অনলাইনে 'অনলাইন ভর্তি' পেজ থেকে ফর্ম পূরণ করুন। এছাড়া শিক্ষার্থীর জন্ম নিবন্ধন সনদ, ২ কপি পাসপোর্ট সাইজ ছবি এবং অভিভাবকের NID কপি প্রয়োজন হবে।";
    }
    if (q.includes("শ্রেণি") || q.includes("ক্লাস") || q.includes("পড়ানো")) {
      return "আমাদের স্কুলে শিশু শ্রেণি (Play) থেকে ৫ম শ্রেণি পর্যন্ত আধুনিক ও ইসলামিক নৈতিক শিক্ষার সমন্বয়ে পাঠদান করা হয়।";
    }
    if (q.includes("ঠিকানা") || q.includes("সময়") || q.includes("কোথায়")) {
      return "আমাদের ঠিকানা: কলেজ রোড, ঝিনাইদহ। স্কুলের সময়সূচি: সকাল ৮:৩০ টা থেকে দুপুর ১:৩০ টা পর্যন্ত (শুক্রবার ও সরকারি ছুটির দিন বন্ধ)।";
    }
    if (q.includes("যাচাই") || q.includes("স্ট্যাটাস") || q.includes("status")) {
      return "মেনু বার থেকে 'আবেদন যাচাই' পেজে গিয়ে আপনার মোবাইল নম্বর দিলেই আবেদনের বর্তমান অবস্থা দেখতে পারবেন।";
    }
    if (q.includes("বেতন") || q.includes("ফি") || q.includes("fee")) {
      return "ভর্তি ও মাসিক বেতন সম্পর্কে বিস্তারিত জানতে সরাসরি স্কুল অফিসে আসুন অথবা নিচের WhatsApp বাটনে ক্লিক করে কথা বলুন।";
    }
    return "ধন্যবাদ আপনার প্রশ্নের জন্য! বিস্তারিত তথ্যের জন্য অনুগ্রহ করে ০১৭০০-০০০০০০ নম্বরে কল করুন অথবা নিচের WhatsApp বাটনে মেসেজ দিন।";
  };

  const handleSend = (textToSend) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg = { sender: "user", text: query };
    const botMsg = { sender: "bot", text: getBotReply(query) };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!textToSend) setInput("");
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* চ্যাটবট উইন্ডো */}
      {isOpen && (
        <div className="w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden mb-2">
          {/* হেডার */}
          <div className="bg-emerald-700 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="bg-white/20 p-2 rounded-full">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-sm">স্কুল হেল্প ডেস্ক (AI)</h3>
                <p className="text-xs text-emerald-100">সবসময় সক্রিয়</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 p-1.5 rounded-lg transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* মেসেজ এরিয়া */}
          <div className="p-4 h-72 overflow-y-auto space-y-3 bg-slate-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-emerald-600 text-white rounded-br-none"
                      : "bg-white text-slate-800 border border-slate-200 rounded-bl-none shadow-xs"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* কুইক প্রশ্ন বাটন */}
          <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto">
            {quickQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSend(q)}
                className="text-xs bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-full whitespace-nowrap transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* ইনপুট বক্স */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="আপনার প্রশ্ন লিখুন..."
              className="flex-grow text-sm px-3.5 py-2 rounded-xl border border-slate-300 focus:outline-none focus:border-emerald-600"
            />
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-xl transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* ভাসমান বাটনসমূহ */}
      <div className="flex items-center gap-3">
        <a
          href="https://wa.me"
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp-এ সরাসরি কথা বলুন"
          className="bg-green-500 hover:bg-green-600 text-white p-3.5 rounded-full shadow-lg hover:scale-105 transition flex items-center gap-2"
        >
          <PhoneCall className="w-6 h-6" />
        </a>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="bg-emerald-700 hover:bg-emerald-800 text-white px-5 py-3.5 rounded-full shadow-xl hover:scale-105 transition flex items-center gap-2 font-bold text-sm cursor-pointer"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="hidden sm:inline">জিজ্ঞাসা করুন</span>
        </button>
      </div>
    </div>
  );
}
