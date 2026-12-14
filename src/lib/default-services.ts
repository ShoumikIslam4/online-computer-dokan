// Default service catalogue — seed ar database-connect-er-age home page,
// duijaygayei ekhan theke ashe (single source of truth).
// Egula sadharon default dam — admin panel theke nijer elakar dam onujayi bodle nio.
// keywords: search-er jonno Bangla / English / Banglish shobdo (database-e jay na).
export type DefaultService = {
  name: string;
  nameBn: string;
  nameEn: string;
  descriptionEn: string;
  category: string;
  price: number;
  unit: string;
  description?: string;
  keywords: string;
};

export const DEFAULT_SERVICES: DefaultService[] = [
  { name: "Black & White Print", nameBn: "সাদা-কালো প্রিন্ট", nameEn: "Black & White Print", descriptionEn: "Documents, assignments and form printing", category: "Print", price: 10, unit: "per_page", description: "ডকুমেন্ট, অ্যাসাইনমেন্ট, ফর্ম প্রিন্ট", keywords: "print প্রিন্ট সাদা কালো document assignment kagoj কাগজ pdf" },
  { name: "Color Print", nameBn: "রঙিন প্রিন্ট", nameEn: "Colour Print", descriptionEn: "Photos and colour document printing", category: "Print", price: 30, unit: "per_page", description: "ছবি ও রঙিন ডকুমেন্ট প্রিন্ট", keywords: "color colour print প্রিন্ট রঙিন ছবি chobi photo" },
  { name: "Photocopy", nameBn: "ফটোকপি", nameEn: "Photocopy", descriptionEn: "ID cards, certificates and paper copies", category: "Print", price: 5, unit: "per_page", description: "আইডি কার্ড, সার্টিফিকেট, কাগজ কপি", keywords: "photocopy ফটোকপি copy কপি id card certificate সার্টিফিকেট" },
  { name: "Scan", nameBn: "স্ক্যান", nameEn: "Scan", descriptionEn: "Scan papers into PDF or image", category: "Print", price: 20, unit: "per_page", description: "কাগজ স্ক্যান করে PDF বা ছবি", keywords: "scan স্ক্যান pdf kagoj কাগজ document" },
  { name: "Lamination", nameBn: "লেমিনেশন", nameEn: "Lamination", descriptionEn: "Protect ID cards and certificates", category: "Print", price: 50, unit: "per_piece", description: "আইডি কার্ড ও সার্টিফিকেট যত্নে রাখা", keywords: "lamination লেমিনেশন id card certificate plastic" },
  { name: "Spiral Binding", nameBn: "স্পাইরাল বাইন্ডিং", nameEn: "Spiral Binding", descriptionEn: "Projects, assignments and note binding", category: "Print", price: 100, unit: "per_piece", description: "প্রজেক্ট, অ্যাসাইনমেন্ট, নোট বাইন্ডিং", keywords: "spiral binding বাইন্ডিং project assignment note খাতা" },
  { name: "Passport Size Chobi (4 copy)", nameBn: "পাসপোর্ট সাইজ ছবি (৪ কপি)", nameEn: "Passport Size Photos (4 copies)", descriptionEn: "For forms and job applications", category: "Photo & Design", price: 100, unit: "fixed", description: "ফর্ম ও চাকরির আবেদনের জন্য", keywords: "passport photo chobi ছবি পাসপোর্ট সাইজ ছবি form chakri job" },
  { name: "Chobi Edit / Background Change", nameBn: "ছবি এডিট / ব্যাকগ্রাউন্ড বদল", nameEn: "Photo Edit / Background Change", descriptionEn: "Change backgrounds, beautify photos", category: "Photo & Design", price: 100, unit: "starting", description: "ব্যাকগ্রাউন্ড বদলানো, ছবি সুন্দর করা", keywords: "photo edit chobi ছবি এডিট background ব্যাকগ্রাউন্ড retouch" },
  { name: "Banner Design", nameBn: "ব্যানার ডিজাইন", nameEn: "Banner Design", descriptionEn: "Banners for shops, events and promotion", category: "Photo & Design", price: 300, unit: "starting", description: "দোকান, অনুষ্ঠান ও প্রচারের ব্যানার", keywords: "banner design ব্যানার ডিজাইন dokan prochar poster" },
  { name: "Visiting Card Design", nameBn: "ভিজিটিং কার্ড ডিজাইন", nameEn: "Visiting Card Design", descriptionEn: "A beautiful card with your name", category: "Photo & Design", price: 300, unit: "starting", description: "নিজের নামের সুন্দর কার্ড ডিজাইন", keywords: "visiting card business card design ভিজিটিং কার্ড ডিজাইন" },
  { name: "Poster / Leaflet Design", nameBn: "পোস্টার / লিফলেট ডিজাইন", nameEn: "Poster / Leaflet Design", descriptionEn: "Poster, leaflet and handbill design", category: "Photo & Design", price: 300, unit: "starting", description: "পোস্টার, লিফলেট ও হ্যান্ডবিল ডিজাইন", keywords: "poster leaflet handbill design পোস্টার লিফলেট ডিজাইন" },
  { name: "CV Banano", nameBn: "CV বানানো", nameEn: "CV Making", descriptionEn: "A neat CV for your job search", category: "Typing & Office", price: 200, unit: "fixed", description: "চাকরির জন্য সাজানো CV", keywords: "cv resume সিভি চাকরি chakri job biodata বায়োডাটা" },
  { name: "Application / Chithi Typing", nameBn: "আবেদন / চিঠি টাইপিং", nameEn: "Application / Letter Typing", descriptionEn: "Bangla and English application typing", category: "Typing & Office", price: 100, unit: "per_page", description: "বাংলা ও ইংরেজি আবেদন টাইপিং", keywords: "application chithi typing আবেদন চিঠি টাইপিং bangla english" },
  { name: "Assignment Typing", nameBn: "অ্যাসাইনমেন্ট টাইপিং", nameEn: "Assignment Typing", descriptionEn: "Neatly typed student assignments", category: "Typing & Office", price: 50, unit: "per_page", description: "ছাত্রছাত্রীর অ্যাসাইনমেন্ট সাজিয়ে টাইপিং", keywords: "assignment typing অ্যাসাইনমেন্ট টাইপিং student project" },
  { name: "Excel Sheet Banano", nameBn: "Excel শিট বানানো", nameEn: "Excel Sheet Making", descriptionEn: "Accounts, lists and report sheets", category: "Typing & Office", price: 300, unit: "starting", description: "হিসাব, তালিকা ও রিপোর্ট শিট", keywords: "excel sheet হিসাব list report spreadsheet এক্সেল" },
  { name: "PowerPoint Slide Banano", nameBn: "PowerPoint স্লাইড বানানো", nameEn: "PowerPoint Slides", descriptionEn: "Class and office presentations", category: "Typing & Office", price: 500, unit: "starting", description: "ক্লাস ও অফিসের প্রেজেন্টেশন", keywords: "powerpoint slide presentation স্লাইড প্রেজেন্টেশন ppt" },
  { name: "Chakrir Abedon (Job Apply)", nameBn: "চাকরির আবেদন", nameEn: "Job Application (Online Apply)", descriptionEn: "Online job form filling", category: "Online Form", price: 150, unit: "fixed", description: "অনলাইনে চাকরির ফর্ম পূরণ", keywords: "chakri job apply abedon চাকরি আবেদন online form সরকারি" },
  { name: "College/University Admission Form", nameBn: "কলেজ/বিশ্ববিদ্যালয় ভর্তি ফর্ম", nameEn: "College/University Admission Form", descriptionEn: "Online admission applications", category: "Online Form", price: 200, unit: "fixed", description: "ভর্তির অনলাইন আবেদন", keywords: "admission vorti college university ভর্তি আবেদন form" },
  { name: "Passport Abedon Form", nameBn: "পাসপোর্ট আবেদন ফর্ম", nameEn: "Passport Application Form", descriptionEn: "Online passport form filling", category: "Online Form", price: 300, unit: "fixed", description: "পাসপোর্টের অনলাইন ফর্ম পূরণ", keywords: "passport abedon পাসপোর্ট আবেদন online form epassport" },
  { name: "NID Correction Abedon", nameBn: "NID সংশোধন আবেদন", nameEn: "NID Correction Application", descriptionEn: "Correct your NID information", category: "Online Form", price: 300, unit: "fixed", description: "NID তথ্য সংশোধনের আবেদন", keywords: "nid correction সংশোধন জাতীয় পরিচয়পত্র voter id card" },
  { name: "Train/Bus Ticket Kata", nameBn: "ট্রেন/বাস টিকিট কাটা", nameEn: "Train/Bus Ticket Booking", descriptionEn: "Ticket price is separate", category: "Ticket & Bill", price: 50, unit: "fixed", description: "টিকিটের দাম আলাদা", keywords: "train bus ticket টিকিট রেল বাস যাত্রা" },
  { name: "Bill Payment", nameBn: "বিল পেমেন্ট", nameEn: "Bill Payment", descriptionEn: "Bill amount is separate", category: "Ticket & Bill", price: 20, unit: "fixed", description: "বিলের টাকা আলাদা", keywords: "bill payment বিল বিদ্যুৎ electricity gas internet" },
  { name: "Windows Setup", nameBn: "Windows সেটআপ", nameEn: "Windows Setup", descriptionEn: "Fresh Windows with essential software", category: "Computer Service", price: 500, unit: "fixed", description: "নতুন Windows ও প্রয়োজনীয় সফটওয়্যার", keywords: "windows setup install উইন্ডোজ সেটআপ laptop computer" },
  { name: "Computer Servicing", nameBn: "কম্পিউটার সার্ভিসিং", nameEn: "Computer Servicing", descriptionEn: "Slow computers and common problems", category: "Computer Service", price: 500, unit: "starting", description: "ধীর কম্পিউটার ও সাধারণ সমস্যা", keywords: "computer servicing repair সার্ভিসিং মেরামত laptop slow" },
  { name: "Software Install", nameBn: "সফটওয়্যার ইনস্টল", nameEn: "Software Installation", descriptionEn: "Essential software installed for you", category: "Computer Service", price: 200, unit: "starting", description: "প্রয়োজনীয় সফটওয়্যার বসিয়ে দেওয়া", keywords: "software install সফটওয়্যার ইনস্টল office antivirus" },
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

/** Database-er service-er jonno Bangla/English nam+description — nam mille default theke. */
export function localizedForServiceName(name: string): {
  nameBn: string;
  nameEn: string;
  descriptionEn: string | null;
} {
  const found = DEFAULT_SERVICES.find(
    (s) => s.name.toLowerCase() === name.trim().toLowerCase(),
  );
  return found
    ? { nameBn: found.nameBn, nameEn: found.nameEn, descriptionEn: found.descriptionEn }
    : { nameBn: name, nameEn: name, descriptionEn: null };
}
