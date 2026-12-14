// Default service catalogue — seed ar database-connect-er-age home page,
// duijaygayei ekhan theke ashe (single source of truth).
// Egula sadharon default dam — admin panel theke nijer elakar dam onujayi bodle nio.
// keywords: search-er jonno Bangla / English / Banglish shobdo (database-e jay na).
export type DefaultService = {
  name: string;
  category: string;
  price: number;
  unit: string;
  description?: string;
  keywords: string;
};

export const DEFAULT_SERVICES: DefaultService[] = [
  { name: "Black & White Print", category: "Print", price: 10, unit: "per_page", description: "ডকুমেন্ট, অ্যাসাইনমেন্ট, ফর্ম প্রিন্ট", keywords: "print প্রিন্ট সাদা কালো document assignment kagoj কাগজ pdf" },
  { name: "Color Print", category: "Print", price: 30, unit: "per_page", description: "ছবি ও রঙিন ডকুমেন্ট প্রিন্ট", keywords: "color colour print প্রিন্ট রঙিন ছবি chobi photo" },
  { name: "Photocopy", category: "Print", price: 5, unit: "per_page", description: "আইডি কার্ড, সার্টিফিকেট, কাগজ কপি", keywords: "photocopy ফটোকপি copy কপি id card certificate সার্টিফিকেট" },
  { name: "Scan", category: "Print", price: 20, unit: "per_page", description: "কাগজ স্ক্যান করে PDF বা ছবি", keywords: "scan স্ক্যান pdf kagoj কাগজ document" },
  { name: "Lamination", category: "Print", price: 50, unit: "per_piece", description: "আইডি কার্ড ও সার্টিফিকেট যত্নে রাখা", keywords: "lamination লেমিনেশন id card certificate plastic" },
  { name: "Spiral Binding", category: "Print", price: 100, unit: "per_piece", description: "প্রজেক্ট, অ্যাসাইনমেন্ট, নোট বাইন্ডিং", keywords: "spiral binding বাইন্ডিং project assignment note খাতা" },
  { name: "Passport Size Chobi (4 copy)", category: "Photo & Design", price: 100, unit: "fixed", description: "ফর্ম ও চাকরির আবেদনের জন্য", keywords: "passport photo chobi ছবি পাসপোর্ট সাইজ ছবি form chakri job" },
  { name: "Chobi Edit / Background Change", category: "Photo & Design", price: 100, unit: "starting", description: "ব্যাকগ্রাউন্ড বদলানো, ছবি সুন্দর করা", keywords: "photo edit chobi ছবি এডিট background ব্যাকগ্রাউন্ড retouch" },
  { name: "Banner Design", category: "Photo & Design", price: 300, unit: "starting", description: "দোকান, অনুষ্ঠান ও প্রচারের ব্যানার", keywords: "banner design ব্যানার ডিজাইন dokan prochar poster" },
  { name: "Visiting Card Design", category: "Photo & Design", price: 300, unit: "starting", description: "নিজের নামের সুন্দর কার্ড ডিজাইন", keywords: "visiting card business card design ভিজিটিং কার্ড ডিজাইন" },
  { name: "Poster / Leaflet Design", category: "Photo & Design", price: 300, unit: "starting", description: "পোস্টার, লিফলেট ও হ্যান্ডবিল ডিজাইন", keywords: "poster leaflet handbill design পোস্টার লিফলেট ডিজাইন" },
  { name: "CV Banano", category: "Typing & Office", price: 200, unit: "fixed", description: "চাকরির জন্য সাজানো CV", keywords: "cv resume সিভি চাকরি chakri job biodata বায়োডাটা" },
  { name: "Application / Chithi Typing", category: "Typing & Office", price: 100, unit: "per_page", description: "বাংলা ও ইংরেজি আবেদন টাইপিং", keywords: "application chithi typing আবেদন চিঠি টাইপিং bangla english" },
  { name: "Assignment Typing", category: "Typing & Office", price: 50, unit: "per_page", description: "ছাত্রছাত্রীর অ্যাসাইনমেন্ট সাজিয়ে টাইপিং", keywords: "assignment typing অ্যাসাইনমেন্ট টাইপিং student project" },
  { name: "Excel Sheet Banano", category: "Typing & Office", price: 300, unit: "starting", description: "হিসাব, তালিকা ও রিপোর্ট শিট", keywords: "excel sheet হিসাব list report spreadsheet এক্সেল" },
  { name: "PowerPoint Slide Banano", category: "Typing & Office", price: 500, unit: "starting", description: "ক্লাস ও অফিসের প্রেজেন্টেশন", keywords: "powerpoint slide presentation স্লাইড প্রেজেন্টেশন ppt" },
  { name: "Chakrir Abedon (Job Apply)", category: "Online Form", price: 150, unit: "fixed", description: "অনলাইনে চাকরির ফর্ম পূরণ", keywords: "chakri job apply abedon চাকরি আবেদন online form সরকারি" },
  { name: "College/University Admission Form", category: "Online Form", price: 200, unit: "fixed", description: "ভর্তির অনলাইন আবেদন", keywords: "admission vorti college university ভর্তি আবেদন form" },
  { name: "Passport Abedon Form", category: "Online Form", price: 300, unit: "fixed", description: "পাসপোর্টের অনলাইন ফর্ম পূরণ", keywords: "passport abedon পাসপোর্ট আবেদন online form epassport" },
  { name: "NID Correction Abedon", category: "Online Form", price: 300, unit: "fixed", description: "NID তথ্য সংশোধনের আবেদন", keywords: "nid correction সংশোধন জাতীয় পরিচয়পত্র voter id card" },
  { name: "Train/Bus Ticket Kata", category: "Ticket & Bill", price: 50, unit: "fixed", description: "টিকিটের দাম আলাদা", keywords: "train bus ticket টিকিট রেল বাস যাত্রা" },
  { name: "Bill Payment", category: "Ticket & Bill", price: 20, unit: "fixed", description: "বিলের টাকা আলাদা", keywords: "bill payment বিল বিদ্যুৎ electricity gas internet" },
  { name: "Windows Setup", category: "Computer Service", price: 500, unit: "fixed", description: "নতুন Windows ও প্রয়োজনীয় সফটওয়্যার", keywords: "windows setup install উইন্ডোজ সেটআপ laptop computer" },
  { name: "Computer Servicing", category: "Computer Service", price: 500, unit: "starting", description: "ধীর কম্পিউটার ও সাধারণ সমস্যা", keywords: "computer servicing repair সার্ভিসিং মেরামত laptop slow" },
  { name: "Software Install", category: "Computer Service", price: 200, unit: "starting", description: "প্রয়োজনীয় সফটওয়্যার বসিয়ে দেওয়া", keywords: "software install সফটওয়্যার ইনস্টল office antivirus" },
];

export function defaultServiceId(index: number): string {
  return `default-${index}`;
}

export function parseDefaultServiceId(id: string): number | null {
  const m = /^default-(\d+)$/.exec(id);
  if (!m) return null;
  const i = parseInt(m[1], 10);
  return i >= 0 && i < DEFAULT_SERVICES.length ? i : null;
}

/** Database-er service-er jonno search keywords — nam mille default theke neya hoy. */
export function keywordsForServiceName(name: string): string {
  const found = DEFAULT_SERVICES.find(
    (s) => s.name.toLowerCase() === name.trim().toLowerCase(),
  );
  return found?.keywords ?? "";
}
