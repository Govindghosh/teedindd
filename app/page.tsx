"use client";

import { useEffect, useRef, useState } from "react";

// ---------- Data ----------

type PropertyType = "house" | "land" | "condo" | "commercial" | "warehouse" | "hotel" | "townhome";

type Listing = {
  title: string;
  loc: string;
  price: string;
  beds?: number;
  baths?: number;
  area: string;
  type: PropertyType;
  pattern: string;
};

type Region = {
  label: string;
  flag: string;
  startPrice: string;
  verifiedCount: number;
  compliance: string;
  whatsapp: string;
  listings: Listing[];
};

const REGIONS: Record<string, Region> = {
  in: {
    label: "India",
    flag: "🇮🇳",
    startPrice: "₹42L",
    verifiedCount: 128,
    compliance: "RERA Registered",
    whatsapp: "919999999999",
    listings: [
      { title: "3BHK Residence, Sector 45", loc: "Gurugram, Haryana", price: "₹1.4 Cr", beds: 3, baths: 3, area: "1,850 sqft", type: "house", pattern: "in1" },
      { title: "Sea-facing Apartment", loc: "Bandra West, Mumbai", price: "₹3.2 Cr", beds: 2, baths: 2, area: "1,120 sqft", type: "condo", pattern: "in2" },
      { title: "Villa with Private Garden", loc: "Whitefield, Bengaluru", price: "₹2.1 Cr", beds: 4, baths: 4, area: "2,600 sqft", type: "house", pattern: "in3" },
    ],
  },
  ae: {
    label: "UAE",
    flag: "🇦🇪",
    startPrice: "AED 850K",
    verifiedCount: 76,
    compliance: "DLD Certified",
    whatsapp: "971999999999",
    listings: [
      { title: "1BR in Marina Tower", loc: "Dubai Marina, Dubai", price: "AED 1.1M", beds: 1, baths: 2, area: "780 sqft", type: "condo", pattern: "ae1" },
      { title: "Off-plan Townhouse", loc: "Dubai South, Dubai", price: "AED 1.6M", beds: 3, baths: 3, area: "2,050 sqft", type: "townhome", pattern: "ae2" },
      { title: "Waterfront Penthouse", loc: "Yas Island, Abu Dhabi", price: "AED 4.3M", beds: 4, baths: 5, area: "3,400 sqft", type: "condo", pattern: "ae3" },
    ],
  },
  th: {
    label: "Thailand",
    flag: "🇹🇭",
    startPrice: "฿3.3M",
    verifiedCount: 31,
    compliance: "Chanote Title Deed",
    whatsapp: "66614519240",
    listings: [
      // Bangkok
      { title: "Commercial Building, Phaholyothin 48", loc: "Phaholyothin, Bangkok", price: "Contact agent", area: "—", type: "commercial", pattern: "th_c1" },
      { title: "Townhome, M. Fon Thong Niwet", loc: "Phaholyothin 59, Bangkok", price: "Contact agent", beds: 3, baths: 2, area: "—", type: "townhome", pattern: "th_h1" },
      { title: "Land, Chokchai 4, Satri Wittaya 2", loc: "Ladprao 71, Bangkok", price: "Contact agent", area: "—", type: "land", pattern: "th_l1" },
      { title: "Reclaimed Land, Soi Petchkasem 77", loc: "Petchkasem, Bangkok", price: "Contact agent", area: "325 sq.w.", type: "land", pattern: "th_l2" },
      { title: "Land for Sale, Nong Chok District", loc: "Nong Chok, Bangkok", price: "Contact agent", area: "—", type: "land", pattern: "th_l3" },
      { title: "2-Storey Detached House, Silver Lake Park", loc: "Suwinthawong 78, Bangkok", price: "Contact agent", beds: 2, baths: 2, area: "102 sq.w.", type: "house", pattern: "th_h2" },
      { title: "5-Storey Office Building", loc: "Suwinthawong Road, Bangkok", price: "Contact agent", area: "135 sq.w.", type: "commercial", pattern: "th_c2" },
      { title: "House with Land, Ladprao 55/2", loc: "Social Work 27, Bangkok", price: "Contact agent", beds: 3, baths: 2, area: "—", type: "house", pattern: "th_h3" },
      { title: "Restaurant, Warehouse & Office", loc: "Khlong Song, Hathairat, Bangkok", price: "Contact agent", area: "3-storey", type: "commercial", pattern: "th_c3" },
      { title: "Noble State 39 — Luxury Condo", loc: "Sukhumvit, near BTS Phrom Phong, Bangkok", price: "Contact agent", beds: 1, baths: 1, area: "—", type: "condo", pattern: "th_cd1" },
      { title: "2-Storey Detached House, Town in Town", loc: "Phlapphla, Wang Thonglang, Bangkok", price: "Contact agent", beds: 2, baths: 2, area: "45 sq.w.", type: "house", pattern: "th_h4" },
      { title: "Land, Tararom Village", loc: "Ramkhamhaeng 150, Bangkok", price: "฿7,900,000", area: "158 sq.w.", type: "land", pattern: "th_l4" },
      // Nonthaburi
      { title: "Land — Reclaimed, Utilities Connected", loc: "Nonthaburi", price: "Contact agent", area: "—", type: "land", pattern: "th_l5" },
      { title: "3-Storey Townhome, Infinity Village", loc: "Bang Bua Thong, Nonthaburi", price: "Contact agent", beds: 3, baths: 3, area: "—", type: "townhome", pattern: "th_h5" },
      { title: "Land — Reclaimed, Utilities Connected", loc: "Nonthaburi", price: "Contact agent", area: "—", type: "land", pattern: "th_l6" },
      { title: "Land, 5 Rai, Ratchaphruek-Nonthaburi 1", loc: "Nonthaburi", price: "฿65,000/sq.w.", area: "5 rai", type: "land", pattern: "th_l7" },
      { title: "Land, 8 Rai, Bang Bua Thong-Suphanburi Rd", loc: "Lahan, Bang Bua Thong, Nonthaburi", price: "฿250,000,000", area: "8 rai", type: "land", pattern: "th_l8" },
      { title: "Land, 5 Rai 70 sq.w., Near Bangkok", loc: "Nonthaburi", price: "฿240,000,000", area: "5 rai 70 sq.w.", type: "land", pattern: "th_l9" },
      // Rayong
      { title: "Land by the Sea, Ban Chang (Phla Beach)", loc: "Rayong, near U-Tapao Airport", price: "Contact agent", area: "275 sq.w.", type: "land", pattern: "th_l10" },
      { title: "Detached House, Rayong Garden Hill", loc: "Tubma, Rayong", price: "฿3,300,000", beds: 3, baths: 2, area: "119 sq.w.", type: "house", pattern: "th_h6" },
      // Chiang Mai
      { title: "Land to Build a House, Saraphi", loc: "Saraphi, Chiang Mai", price: "Contact agent", area: "94 sq.w.", type: "land", pattern: "th_l11" },
      // Songkhla
      { title: "Reclaimed Land, Soi Kanchanawanich 7", loc: "Songkhla, near Songkhla Rajabhat", price: "Contact agent", area: "49.4 sq.w.", type: "land", pattern: "th_l12" },
      // Roi Et
      { title: "House with Land, Mueang District", loc: "Mueang, Roi Et", price: "Contact agent", area: "—", type: "house", pattern: "th_h7" },
      // Khon Kaen
      { title: "Weeranya View Hotel (Rim Bueng Kaen Nakhon)", loc: "Khon Kaen", price: "Contact agent", area: "—", type: "hotel", pattern: "th_ht1" },
      // Ayutthaya
      { title: "Land near Bypass Road", loc: "Phra Nakhon Si Ayutthaya", price: "฿31,680,000", area: "—", type: "land", pattern: "th_l13" },
      // Samut Prakan
      { title: "Warehouse for Rent, Soi Suksawat 78", loc: "Phra Samut Chedi, Samut Prakan", price: "฿150,000/mo", area: "—", type: "warehouse", pattern: "th_w1" },
      // Chonburi
      { title: "Land, 18 Rai, near Sukhumvit Road", loc: "Chonburi", price: "฿2,500,000", area: "18 rai", type: "land", pattern: "th_l14" },
      // Kanchanaburi
      { title: "Land, 35 Rai — Front Road, Back Kwai Noi River", loc: "Mueang, Kanchanaburi", price: "Contact agent", area: "35 rai", type: "land", pattern: "th_l15" },
      // Prachuap Khiri Khan
      { title: "Beachfront Land, 237 Rai, Ban Krut", loc: "Ban Krut, Prachuap Khiri Khan", price: "฿829,500,000", area: "237 rai (1,183m wide)", type: "land", pattern: "th_l16" },
      // Samut Sakhon
      { title: "Coconut Plantation Land, Ban Phaew", loc: "Ban Phaew, Samut Sakhon", price: "Contact agent", area: "—", type: "land", pattern: "th_l17" },
      { title: "Purple Zone Land — Ready to Use", loc: "Samut Sakhon", price: "฿10,875,000", area: "—", type: "land", pattern: "th_l18" },
    ],
  },
};

type RegionKey = keyof typeof REGIONS;
type LangKey = "en" | "hi" | "ar" | "th";

const REGION_LANG: Record<string, LangKey> = { in: "hi", ae: "ar", th: "th" };

// ---------- Translations ----------

const I18N: Record<LangKey, Record<string, string>> = {
  en: {
    nav_listings: "Listings", nav_process: "How it works", nav_trust: "Why TEEDIN DD", nav_contact: "Contact", nav_cta: "Talk to us",
    hero_eyebrow: "Cross-border property, verified end to end",
    hero_headline: "Every market has its own rules. We already know them.",
    hero_sub: "TEEDIN DD matches you with legally verified property in India, the UAE and Thailand — then walks the paperwork, the site visit and the closing with you, region by region.",
    hero_cta1: "View verified listings", hero_cta2: "Get a callback",
    panel_starting: "Starting from", panel_verified: "Verified listings", panel_cta: "Chat about {region} properties",
    trust1_title: "Legal document check", trust1_desc: "Title, ownership & compliance verified before it's listed.",
    trust2_title: "Escrow-backed closing", trust2_desc: "Funds move only when agreed conditions are met.",
    trust3_title: "Site-visit verified", trust3_desc: "Every listing photographed and inspected in person.",
    trust4_title: "No data stored", trust4_desc: "Enquiries go straight to WhatsApp — nothing kept on a server.",
    listings_title: "Handpicked in {region}", listings_desc: "A small, current selection — the full catalogue is shared directly over WhatsApp once we know what you're looking for.",
    process_title: "How a cross-border purchase works", process_desc: "Four steps, the same order every time, whichever market you're buying in.",
    process1_title: "Enquiry", process1_desc: "Tell us the region, budget and purpose — buy, rent or invest.",
    process2_title: "Verification", process2_desc: "We shortlist and confirm title, pricing and paperwork before you see it.",
    process3_title: "Visit", process3_desc: "In-person or live video walkthrough, on your schedule and time zone.",
    process4_title: "Closing", process4_desc: "Legal transfer and escrow-backed payment, tracked to handover.",
    testi_title: "What buyers say",
    lead_title: "Get matched with a verified property", lead_note: "Fill this in and it opens directly in WhatsApp, prefilled — nothing is saved or sent anywhere else.",
    lead_security: "No backend, no database — your details only ever reach us, on WhatsApp.", lead_direct: "Or just message us directly",
    form_name: "Full name", form_phone: "Phone / WhatsApp", form_region: "Region", form_intent: "Looking to",
    intent_buy: "Buy", intent_rent: "Rent", intent_invest: "Invest", form_budget: "Approximate budget", form_submit: "Send via WhatsApp",
    footer_regions: "Regions", footer_company: "Company", footer_contact: "Contact", footer_cookies: "Cookie preferences",
    cookie_text: "We use a small amount of local storage to remember your chosen region and language. No personal data is ever sent to a server — everything on this site goes straight to WhatsApp.",
    cookie_accept: "Accept all", cookie_necessary: "Necessary only", cookie_manage: "Manage",
    modal_title: "Manage preferences", modal_necessary_title: "Necessary", modal_necessary_desc: "Required for the site to function. Always on.",
    modal_pref_title: "Preferences", modal_pref_desc: "Remembers your region and language for next visit.",
    modal_analytics_title: "Analytics", modal_analytics_desc: "Off by default. Nothing is currently connected.", modal_save: "Save preferences",
    bed: "bed", bath: "bath", enquire: "Enquire on WhatsApp",
  },
  hi: {
    nav_listings: "लिस्टिंग", nav_process: "प्रक्रिया", nav_trust: "क्यों TEEDIN DD", nav_contact: "संपर्क करें", nav_cta: "हमसे बात करें",
    hero_eyebrow: "सीमा-पार प्रॉपर्टी, पूरी तरह वेरिफाइड",
    hero_headline: "हर मार्केट के अपने नियम हैं। हमें वो पहले से पता हैं।",
    hero_sub: "TEEDIN DD आपको भारत, यूएई और थाईलैंड में कानूनी रूप से वेरिफाइड प्रॉपर्टी से जोड़ता है — फिर पेपरवर्क, साइट विज़िट और क्लोज़िंग तक साथ रहता है।",
    hero_cta1: "वेरिफाइड लिस्टिंग देखें", hero_cta2: "कॉलबैक पाएं",
    panel_starting: "शुरुआती कीमत", panel_verified: "वेरिफाइड लिस्टिंग", panel_cta: "{region} प्रॉपर्टी पर बात करें",
    trust1_title: "कानूनी दस्तावेज़ जांच", trust1_desc: "लिस्ट होने से पहले टाइटल और मालिकाना हक वेरिफाई होता है।",
    trust2_title: "एस्क्रो-बैक्ड क्लोज़िंग", trust2_desc: "शर्तें पूरी होने पर ही पैसा ट्रांसफर होता है।",
    trust3_title: "साइट-विज़िट वेरिफाइड", trust3_desc: "हर लिस्टिंग की व्यक्तिगत रूप से जांच और फोटो होती है।",
    trust4_title: "कोई डेटा स्टोर नहीं", trust4_desc: "पूछताछ सीधे WhatsApp पर जाती है — सर्वर पर कुछ भी सेव नहीं होता।",
    listings_title: "{region} में चुनी हुई प्रॉपर्टी", listings_desc: "एक छोटा सा मौजूदा चयन — पूरी सूची आपकी ज़रूरत जानने के बाद WhatsApp पर भेजी जाती है।",
    process_title: "सीमा-पार खरीद कैसे होती है", process_desc: "चार चरण, हर बार एक ही क्रम में — चाहे मार्केट कोई भी हो।",
    process1_title: "पूछताछ", process1_desc: "क्षेत्र, बजट और उद्देश्य बताएं — खरीदना, किराया या निवेश।",
    process2_title: "वेरिफिकेशन", process2_desc: "देखने से पहले हम टाइटल, कीमत और कागज़ात कन्फर्म करते हैं।",
    process3_title: "विज़िट", process3_desc: "आपके समय अनुसार, व्यक्तिगत रूप से या लाइव वीडियो पर।",
    process4_title: "क्लोज़िंग", process4_desc: "कानूनी ट्रांसफर और एस्क्रो-बैक्ड पेमेंट, हैंडओवर तक ट्रैक होता है।",
    testi_title: "ग्राहक क्या कहते हैं",
    lead_title: "वेरिफाइड प्रॉपर्टी से जुड़ें", lead_note: "यह भरें और यह सीधे WhatsApp पर खुल जाएगा — कुछ भी सेव या कहीं और नहीं भेजा जाता।",
    lead_security: "कोई बैकएंड नहीं, कोई डेटाबेस नहीं — आपकी जानकारी सिर्फ WhatsApp पर हम तक पहुंचती है।", lead_direct: "या सीधे मैसेज करें",
    form_name: "पूरा नाम", form_phone: "फ़ोन / WhatsApp", form_region: "क्षेत्र", form_intent: "आप क्या चाहते हैं",
    intent_buy: "खरीदना", intent_rent: "किराया", intent_invest: "निवेश", form_budget: "अनुमानित बजट", form_submit: "WhatsApp पर भेजें",
    footer_regions: "क्षेत्र", footer_company: "कंपनी", footer_contact: "संपर्क", footer_cookies: "कुकी सेटिंग्स",
    cookie_text: "हम आपका चुना हुआ क्षेत्र और भाषा याद रखने के लिए थोड़ी लोकल स्टोरेज का उपयोग करते हैं।",
    cookie_accept: "सभी स्वीकारें", cookie_necessary: "केवल आवश्यक", cookie_manage: "प्रबंधित करें",
    modal_title: "प्राथमिकताएं प्रबंधित करें", modal_necessary_title: "आवश्यक", modal_necessary_desc: "साइट चलाने के लिए ज़रूरी। हमेशा चालू।",
    modal_pref_title: "प्राथमिकताएं", modal_pref_desc: "अगली बार के लिए आपका क्षेत्र और भाषा याद रखता है।",
    modal_analytics_title: "एनालिटिक्स", modal_analytics_desc: "डिफ़ॉल्ट रूप से बंद।", modal_save: "सेटिंग्स सेव करें",
    bed: "बेड", bath: "बाथ", enquire: "WhatsApp पर पूछें",
  },
  ar: {
    nav_listings: "العقارات", nav_process: "آلية العمل", nav_trust: "لماذا TEEDIN DD", nav_contact: "تواصل معنا", nav_cta: "تحدث معنا",
    hero_eyebrow: "عقارات عابرة للحدود، موثّقة بالكامل",
    hero_headline: "لكل سوق قواعده الخاصة، ونحن نعرفها مسبقًا.",
    hero_sub: "تربطك TEEDIN DD بعقارات موثقة قانونيًا في الهند والإمارات وتايلاند، ثم نرافقك في الأوراق والمعاينة والإغلاق خطوة بخطوة.",
    hero_cta1: "عرض العقارات الموثقة", hero_cta2: "اطلب اتصالًا",
    panel_starting: "يبدأ من", panel_verified: "عقارات موثقة", panel_cta: "تحدث عن عقارات {region}",
    trust1_title: "فحص المستندات القانونية", trust1_desc: "يتم التحقق من الملكية والامتثال قبل الإدراج.",
    trust2_title: "إغلاق مضمون بالضمان", trust2_desc: "تتحرك الأموال فقط عند استيفاء الشروط المتفق عليها.",
    trust3_title: "معاينة ميدانية موثقة", trust3_desc: "يتم تصوير وفحص كل عقار شخصيًا.",
    trust4_title: "لا يتم تخزين بيانات", trust4_desc: "تصل الاستفسارات مباشرة إلى واتساب — لا شيء يُحفظ على خادم.",
    listings_title: "عقارات مختارة في {region}", listings_desc: "مجموعة صغيرة حالية — تُشارك القائمة الكاملة مباشرة عبر واتساب.",
    process_title: "كيف تتم عملية الشراء عبر الحدود", process_desc: "أربع خطوات بنفس الترتيب دائمًا، أيًا كان السوق.",
    process1_title: "الاستفسار", process1_desc: "أخبرنا بالمنطقة والميزانية والغرض — شراء أو إيجار أو استثمار.",
    process2_title: "التحقق", process2_desc: "نؤكد الملكية والسعر والمستندات قبل أن تراها.",
    process3_title: "المعاينة", process3_desc: "حضوريًا أو عبر جولة فيديو مباشرة، حسب توقيتك.",
    process4_title: "الإغلاق", process4_desc: "نقل قانوني ودفع مضمون بالضمان، متابَع حتى التسليم.",
    testi_title: "ماذا يقول المشترون",
    lead_title: "تواصل مع عقار موثّق", lead_note: "املأ هذا النموذج ليفتح مباشرة في واتساب — لا يُحفظ أو يُرسل شيء إلى أي مكان آخر.",
    lead_security: "بدون خادم خلفي وبدون قاعدة بيانات — تصل بياناتك إلينا فقط عبر واتساب.", lead_direct: "أو راسلنا مباشرة",
    form_name: "الاسم الكامل", form_phone: "الهاتف / واتساب", form_region: "المنطقة", form_intent: "أرغب في",
    intent_buy: "الشراء", intent_rent: "الإيجار", intent_invest: "الاستثمار", form_budget: "الميزانية التقريبية", form_submit: "إرسال عبر واتساب",
    footer_regions: "المناطق", footer_company: "الشركة", footer_contact: "تواصل", footer_cookies: "إعدادات الكوكيز",
    cookie_text: "نستخدم مساحة تخزين محلية بسيطة لتذكر المنطقة واللغة التي اخترتها.",
    cookie_accept: "قبول الكل", cookie_necessary: "الضروري فقط", cookie_manage: "إدارة",
    modal_title: "إدارة التفضيلات", modal_necessary_title: "ضروري", modal_necessary_desc: "مطلوب لعمل الموقع. مفعّل دائمًا.",
    modal_pref_title: "التفضيلات", modal_pref_desc: "يتذكر منطقتك ولغتك للزيارة القادمة.",
    modal_analytics_title: "التحليلات", modal_analytics_desc: "متوقفة افتراضيًا.", modal_save: "حفظ التفضيلات",
    bed: "غرفة", bath: "حمام", enquire: "استفسر عبر واتساب",
  },
  th: {
    nav_listings: "รายการอสังหาฯ", nav_process: "ขั้นตอนการทำงาน", nav_trust: "ทำไมต้อง TEEDIN DD", nav_contact: "ติดต่อเรา", nav_cta: "คุยกับเรา",
    hero_eyebrow: "อสังหาริมทรัพย์ข้ามพรมแดน ตรวจสอบครบทุกขั้นตอน",
    hero_headline: "แต่ละตลาดมีกฎของตัวเอง เรารู้กฎเหล่านั้นอยู่แล้ว",
    hero_sub: "TEEDIN DD จับคู่คุณกับอสังหาริมทรัพย์ที่ตรวจสอบถูกต้องตามกฎหมายในอินเดีย สหรัฐอาหรับเอมิเรตส์ และไทย",
    hero_cta1: "ดูรายการที่ตรวจสอบแล้ว", hero_cta2: "ขอให้โทรกลับ",
    panel_starting: "เริ่มต้นที่", panel_verified: "รายการที่ตรวจสอบแล้ว", panel_cta: "คุยเรื่องอสังหาฯ ใน{region}",
    trust1_title: "ตรวจสอบเอกสารทางกฎหมาย", trust1_desc: "ตรวจสอบกรรมสิทธิ์และความถูกต้องก่อนลงประกาศ",
    trust2_title: "ปิดการซื้อขายผ่านเอสโครว์", trust2_desc: "เงินจะเคลื่อนไหวเมื่อเงื่อนไขที่ตกลงกันครบถ้วนเท่านั้น",
    trust3_title: "ตรวจสอบสถานที่จริง", trust3_desc: "ทุกรายการถ่ายภาพและตรวจสอบด้วยตนเอง",
    trust4_title: "ไม่มีการเก็บข้อมูล", trust4_desc: "คำถามจะส่งตรงไปยัง WhatsApp โดยไม่มีการเก็บไว้บนเซิร์ฟเวอร์",
    listings_title: "คัดสรรใน{region}", listings_desc: "รายการปัจจุบันจำนวนหนึ่ง — รายการทั้งหมดจะส่งให้ทาง WhatsApp",
    process_title: "การซื้อข้ามพรมแดนทำงานอย่างไร", process_desc: "สี่ขั้นตอน เรียงลำดับเดิมทุกครั้ง ไม่ว่าจะเป็นตลาดใด",
    process1_title: "สอบถาม", process1_desc: "บอกภูมิภาค งบประมาณ และวัตถุประสงค์ — ซื้อ เช่า หรือลงทุน",
    process2_title: "ตรวจสอบ", process2_desc: "เรายืนยันกรรมสิทธิ์ ราคา และเอกสารก่อนที่คุณจะเห็น",
    process3_title: "เยี่ยมชม", process3_desc: "เยี่ยมชมด้วยตนเองหรือผ่านวิดีโอสด ตามเวลาที่คุณสะดวก",
    process4_title: "ปิดการขาย", process4_desc: "โอนกรรมสิทธิ์ตามกฎหมายและชำระเงินผ่านเอสโครว์",
    testi_title: "ความคิดเห็นจากผู้ซื้อ",
    lead_title: "จับคู่กับอสังหาริมทรัพย์ที่ตรวจสอบแล้ว", lead_note: "กรอกแบบฟอร์มนี้แล้วระบบจะเปิด WhatsApp พร้อมข้อความไว้ล่วงหน้า",
    lead_security: "ไม่มีเซิร์ฟเวอร์เบื้องหลัง ไม่มีฐานข้อมูล — ข้อมูลของคุณจะถึงเราผ่าน WhatsApp เท่านั้น", lead_direct: "หรือส่งข้อความหาเราโดยตรง",
    form_name: "ชื่อ-นามสกุล", form_phone: "เบอร์โทร / WhatsApp", form_region: "ภูมิภาค", form_intent: "ต้องการ",
    intent_buy: "ซื้อ", intent_rent: "เช่า", intent_invest: "ลงทุน", form_budget: "งบประมาณโดยประมาณ", form_submit: "ส่งผ่าน WhatsApp",
    footer_regions: "ภูมิภาค", footer_company: "บริษัท", footer_contact: "ติดต่อ", footer_cookies: "การตั้งค่าคุกกี้",
    cookie_text: "เราใช้พื้นที่จัดเก็บข้อมูลในเครื่องเล็กน้อยเพื่อจดจำภูมิภาคและภาษาที่คุณเลือก",
    cookie_accept: "ยอมรับทั้งหมด", cookie_necessary: "เฉพาะที่จำเป็น", cookie_manage: "จัดการ",
    modal_title: "จัดการการตั้งค่า", modal_necessary_title: "จำเป็น", modal_necessary_desc: "จำเป็นสำหรับการทำงานของเว็บไซต์",
    modal_pref_title: "การตั้งค่า", modal_pref_desc: "จดจำภูมิภาคและภาษาของคุณสำหรับการเยี่ยมชมครั้งถัดไป",
    modal_analytics_title: "การวิเคราะห์", modal_analytics_desc: "ปิดโดยค่าเริ่มต้น", modal_save: "บันทึกการตั้งค่า",
    bed: "ห้องนอน", bath: "ห้องน้ำ", enquire: "สอบถามผ่าน WhatsApp",
  },
};

// ---------- Helpers ----------

function buildWaLink(number: string, text: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

// Deterministic SVG card art — colour keyed by property type prefix
const CARD_COLORS: Record<string, string> = {
  in1: "#12274d", in2: "#16305e", in3: "#0e213f",
  ae1: "#1c2f52", ae2: "#233a63", ae3: "#152647",
  // Thailand — land (forest green tones)
  th_l1: "#0e3320", th_l2: "#0b2e1c", th_l3: "#133d26", th_l4: "#0f3822",
  th_l5: "#0c3118", th_l6: "#102e1a", th_l7: "#0e3820", th_l8: "#0b321c",
  th_l9: "#113a24", th_l10: "#0c3319", th_l11: "#103522", th_l12: "#0e2e1a",
  th_l13: "#0f3621", th_l14: "#0c301e", th_l15: "#113324", th_l16: "#0b3019",
  th_l17: "#0e3320", th_l18: "#103322",
  // Thailand — house / townhome (deep navy)
  th_h1: "#12274d", th_h2: "#16305e", th_h3: "#0e213f",
  th_h4: "#152647", th_h5: "#1a3060", th_h6: "#0d2040", th_h7: "#133050",
  // Thailand — commercial / hotel / warehouse (dark slate)
  th_c1: "#1e1e2e", th_c2: "#222235", th_c3: "#1a1a2c",
  th_cd1: "#123b34", th_ht1: "#1e2a3a", th_w1: "#252525",
};

function cardSvg(seed: string) {
  const c = CARD_COLORS[seed] ?? "#12274d";
  return `<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="190" fill="${c}"/>
    <g opacity="0.5" stroke="#B8925A" stroke-width="1">
      <line x1="0" y1="150" x2="400" y2="150"/>
      <rect x="30" y="90" width="26" height="60" fill="none"/>
      <rect x="70" y="60" width="26" height="90" fill="none"/>
      <rect x="110" y="105" width="26" height="45" fill="none"/>
      <rect x="300" y="75" width="26" height="75" fill="none"/>
      <rect x="340" y="100" width="26" height="50" fill="none"/>
    </g>
  </svg>`;
}

// ---------- Component ----------

export default function Home() {
  const [region, setRegion] = useState<RegionKey>("in");
  const [lang, setLang] = useState<LangKey>("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cookieShown, setCookieShown] = useState(false);
  const [modalShown, setModalShown] = useState(false);
  const [prefOn, setPrefOn] = useState(true);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Popup lead form
  const [popupShown, setPopupShown] = useState(false);
  const [popupName, setPopupName] = useState("");
  const [popupPhone, setPopupPhone] = useState("");
  const [popupType, setPopupType] = useState("House / Villa");
  const [popupRegion, setPopupRegion] = useState("Thailand");

  const r = REGIONS[region];

  function t(key: string): string {
    return (I18N[lang]?.[key] ?? I18N.en[key]) ?? key;
  }

  function tr(key: string): string {
    return t(key).replace("{region}", r.label);
  }

  function applyState(newRegion: RegionKey, newLang: LangKey) {
    setRegion(newRegion);
    setLang(newLang);
    const html = document.documentElement;
    html.setAttribute("data-region", newRegion);
    html.setAttribute("data-lang", newLang);
    html.setAttribute("lang", newLang);
    try {
      if (localStorage.getItem("meridian_consent") !== "necessary") {
        localStorage.setItem("meridian_region", newRegion);
        localStorage.setItem("meridian_lang", newLang);
      }
    } catch {}
  }

  function applyRegion(key: RegionKey) {
    applyState(key, REGION_LANG[key]);
  }

  function applyLang(key: LangKey) {
    applyState(region, key);
  }

  useEffect(() => {
    let savedRegion: RegionKey = "in";
    let savedLang: LangKey = "en";
    try {
      const sr = localStorage.getItem("meridian_region") as RegionKey | null;
      const sl = localStorage.getItem("meridian_lang") as LangKey | null;
      if (sr && sr in REGIONS) savedRegion = sr;
      if (sl && sl in I18N) savedLang = sl;
      else {
        const nav = (navigator.language ?? "en").toLowerCase();
        if (nav.startsWith("hi")) { savedLang = "hi"; savedRegion = "in"; }
        else if (nav.startsWith("ar")) { savedLang = "ar"; savedRegion = "ae"; }
        else if (nav.startsWith("th")) { savedLang = "th"; savedRegion = "th"; }
      }
      if (!localStorage.getItem("meridian_consent")) setCookieShown(true);
    } catch {}
    applyState(savedRegion, savedLang);

    // Show popup after 2.5s unless dismissed in the last 7 days
    try {
      const dismissed = localStorage.getItem("teedindd_popup_dismissed");
      const sevenDays = 7 * 24 * 60 * 60 * 1000;
      if (!dismissed || Date.now() - Number(dismissed) > sevenDays) {
        setTimeout(() => setPopupShown(true), 2500);
      }
    } catch {}
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function acceptAll() {
    try { localStorage.setItem("meridian_consent", "all"); } catch {}
    setCookieShown(false);
  }

  function necessaryOnly() {
    try {
      localStorage.setItem("meridian_consent", "necessary");
      localStorage.removeItem("meridian_region");
      localStorage.removeItem("meridian_lang");
    } catch {}
    setCookieShown(false);
  }

  function dismissPopup() {
    try { localStorage.setItem("teedindd_popup_dismissed", String(Date.now())); } catch {}
    setPopupShown(false);
  }

  function handlePopupSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!popupName.trim() || !popupPhone.trim()) return;
    const waNumber = "66614519240";
    const msg = `Hi! I found your site and I'm interested in property.\nName: ${popupName}\nWhatsApp: ${popupPhone}\nLooking for: ${popupType}\nRegion: ${popupRegion}`;
    window.open(buildWaLink(waNumber, msg), "_blank");
    dismissPopup();
  }

  function saveModal() {
    try { localStorage.setItem("meridian_consent", prefOn ? "all" : "necessary"); } catch {}
    setModalShown(false);
    setCookieShown(false);
  }

  function handleLeadSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    if (fd.get("company")) return; // honeypot
    const rgKey = fd.get("region") as RegionKey;
    const rg = REGIONS[rgKey];
    const msg = `Hi, I'm ${fd.get("name")}.\nPhone: ${fd.get("phone")}\nRegion: ${rg.label}\nLooking to: ${fd.get("intent")}\nBudget: ${fd.get("budget") || "Not specified"}`;
    window.open(buildWaLink(rg.whatsapp, msg), "_blank");
  }

  function scrollToTop(rk: RegionKey) {
    applyRegion(rk);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const waLink = buildWaLink(r.whatsapp, `Hi, I'd like help with ${r.label} properties.`);
  const panelWaLink = buildWaLink(r.whatsapp, `Hi, I'd like to know more about ${r.label} properties.`);
  const directWaLink = buildWaLink(r.whatsapp, "Hi, I would like to speak to someone about a property.");

  return (
    <>
      {/* ===== HEADER ===== */}
      <header>
        <div className="wrap nav-row">
          <a href="#top" className="logo">
            <svg viewBox="0 0 26 26" fill="none">
              <circle cx="13" cy="13" r="11" stroke="#B8925A" strokeWidth="1.4" />
              <ellipse cx="13" cy="13" rx="4.5" ry="11" stroke="#B8925A" strokeWidth="1.1" />
              <line x1="2" y1="13" x2="24" y2="13" stroke="#B8925A" strokeWidth="1.1" />
            </svg>
            <span>TEEDIN DD</span>
          </a>
          <nav className="primary">
            <a href="#listings">{t("nav_listings")}</a>
            <a href="#process">{t("nav_process")}</a>
            <a href="#trust">{t("nav_trust")}</a>
            <a href="#contact">{t("nav_contact")}</a>
          </nav>
          <div className="nav-right">
            <select
              className="lang-select"
              value={region}
              onChange={(e) => applyRegion(e.target.value as RegionKey)}
            >
              <option value="in">🇮🇳 India (HI)</option>
              <option value="ae">🇦🇪 UAE (AR)</option>
              <option value="th">🇹🇭 Thailand (TH)</option>
            </select>
            <a href="#contact" className="btn btn-brass">{t("nav_cta")}</a>
            <button className="hamburger" onClick={() => setMobileMenuOpen(true)}>
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ===== MOBILE MENU OVERLAY ===== */}
      <div className={`mobile-menu-overlay ${mobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-menu-header wrap">
          <a href="#top" className="logo" onClick={() => setMobileMenuOpen(false)}>
            <svg viewBox="0 0 26 26" fill="none">
              <circle cx="13" cy="13" r="11" stroke="#B8925A" strokeWidth="1.4" />
              <ellipse cx="13" cy="13" rx="4.5" ry="11" stroke="#B8925A" strokeWidth="1.1" />
              <line x1="2" y1="13" x2="24" y2="13" stroke="#B8925A" strokeWidth="1.1" />
            </svg>
            <span>TEEDIN DD</span>
          </a>
          <button className="hamburger close-btn" onClick={() => setMobileMenuOpen(false)}>
            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
        <nav className="mobile-nav-links wrap">
          <a href="#listings" onClick={() => setMobileMenuOpen(false)}>{t("nav_listings")}</a>
          <a href="#process" onClick={() => setMobileMenuOpen(false)}>{t("nav_process")}</a>
          <a href="#trust" onClick={() => setMobileMenuOpen(false)}>{t("nav_trust")}</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>{t("nav_contact")}</a>
        </nav>
        <div className="mobile-menu-bottom wrap">
          <select
            className="lang-select mobile-select"
            value={region}
            onChange={(e) => { applyRegion(e.target.value as RegionKey); setMobileMenuOpen(false); }}
          >
            <option value="in">🇮🇳 India (HI)</option>
            <option value="ae">🇦🇪 UAE (AR)</option>
            <option value="th">🇹🇭 Thailand (TH)</option>
          </select>
          <a href="#contact" className="btn btn-brass" style={{width: '100%', justifyContent: 'center'}} onClick={() => setMobileMenuOpen(false)}>{t("nav_cta")}</a>
        </div>
      </div>

      {/* ===== HERO ===== */}
      <section className="hero" id="top">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">{t("hero_eyebrow")}</div>
            <h1 className="hero-headline">{t("hero_headline")}</h1>
            <p className="hero-sub">{t("hero_sub")}</p>
            <div className="hero-cta-row">
              <a href="#listings" className="btn btn-brass">{t("hero_cta1")}</a>
              <a href="#contact" className="btn btn-ghost-light">{t("hero_cta2")}</a>
            </div>
          </div>

          {/* Region Control Panel */}
          <div className="panel">
            <div className="region-tabs" role="tablist" aria-label="Select region">
              {(["in", "ae", "th"] as RegionKey[]).map((rk) => (
                <button
                  key={rk}
                  className={`region-tab${region === rk ? " active" : ""}`}
                  data-region={rk}
                  role="tab"
                  aria-selected={region === rk}
                  onClick={() => applyRegion(rk)}
                >
                  {REGIONS[rk].flag} {REGIONS[rk].label}
                </button>
              ))}
            </div>
            <div className="compliance-badge">
              <span className="dot" />
              <span>{r.compliance}</span>
            </div>
            <div className="panel-stats">
              <div>
                <div className="panel-stat-label">{t("panel_starting")}</div>
                <div className="panel-stat-value">{r.startPrice}</div>
              </div>
              <div>
                <div className="panel-stat-label">{t("panel_verified")}</div>
                <div className="panel-stat-value">{r.verifiedCount}</div>
              </div>
            </div>
            <a href={panelWaLink} className="btn btn-brass panel-cta" target="_blank" rel="noopener noreferrer">
              {tr("panel_cta")}
            </a>
          </div>
        </div>
      </section>

      {/* ===== TRUST BAR ===== */}
      <div className="trust-bar" id="trust">
        <div className="wrap trust-grid">
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
            </svg>
            <div>
              <div className="trust-item-title">{t("trust1_title")}</div>
              <div className="trust-item-desc">{t("trust1_desc")}</div>
            </div>
          </div>
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M3 12l4 4L21 4" />
            </svg>
            <div>
              <div className="trust-item-title">{t("trust2_title")}</div>
              <div className="trust-item-desc">{t("trust2_desc")}</div>
            </div>
          </div>
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7v5l3 3" />
            </svg>
            <div>
              <div className="trust-item-title">{t("trust3_title")}</div>
              <div className="trust-item-desc">{t("trust3_desc")}</div>
            </div>
          </div>
          <div className="trust-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="4" y="10" width="16" height="10" rx="1" />
              <path d="M8 10V7a4 4 0 018 0v3" />
            </svg>
            <div>
              <div className="trust-item-title">{t("trust4_title")}</div>
              <div className="trust-item-desc">{t("trust4_desc")}</div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== LISTINGS ===== */}
      <section className="block" id="listings">
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>{tr("listings_title")}</h2>
              <p className="section-desc">{t("listings_desc")}</p>
            </div>
          </div>
          <div className="listing-grid-wrap">
            <div className="listing-grid">
            {r.listings.map((l) => (
              <div className="card" key={l.pattern}>
                <div className="card-media">
                  <div dangerouslySetInnerHTML={{ __html: cardSvg(l.pattern) }} style={{ position: "absolute", inset: 0 }} />
                  <span className="card-verified" style={{
                    background: l.type === "land" ? "rgba(15,70,35,0.9)"
                      : l.type === "warehouse" ? "rgba(40,40,40,0.9)"
                      : l.type === "commercial" || l.type === "hotel" ? "rgba(30,30,70,0.9)"
                      : "rgba(31,122,92,0.9)"
                  }}>
                    {l.type.charAt(0).toUpperCase() + l.type.slice(1)}
                  </span>
                  <span className="card-price-tag">{l.price}</span>
                </div>
                <div className="card-body">
                  <h3>{l.title}</h3>
                  <div className="card-loc">{l.loc}</div>
                  <div className="card-specs">
                    {l.beds != null && (
                      <span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path d="M3 10v10h18V10M1 10l11-7 11 7" />
                        </svg>
                        {l.beds} {t("bed")}
                      </span>
                    )}
                    {l.baths != null && (
                      <span>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <rect x="3" y="10" width="18" height="9" rx="1" />
                          <path d="M7 10V6a2 2 0 014 0" />
                        </svg>
                        {l.baths} {t("bath")}
                      </span>
                    )}
                    {l.area !== "—" && <span>{l.area}</span>}
                  </div>
                  <a
                    className="card-cta"
                    target="_blank"
                    rel="noopener noreferrer"
                    href={buildWaLink(r.whatsapp, `Hi, I am interested in: ${l.title} (${l.loc}, ${l.price}).`)}
                  >
                    {t("enquire")}
                  </a>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="block" id="process" style={{ background: "var(--color-paper)", borderTop: "1px solid var(--color-line)", borderBottom: "1px solid var(--color-line)" }}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <h2>{t("process_title")}</h2>
              <p className="section-desc">{t("process_desc")}</p>
            </div>
          </div>
          <div className="process-list">
            {[1, 2, 3, 4].map((n) => (
              <div className="process-item" key={n}>
                <div className="process-num">0{n}</div>
                <h3>{t(`process${n}_title`)}</h3>
                <p>{t(`process${n}_desc`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="block">
        <div className="wrap">
          <div className="section-head">
            <div><h2>{t("testi_title")}</h2></div>
          </div>
          <div className="testi-grid">
            <div className="testi-card">
              <p className="testi-quote">"They checked the title before I even asked. That's what made me trust the rest of the process."</p>
              <div className="testi-name">EDIT_ME — Client Name</div>
              <div className="testi-loc">Gurugram, India</div>
            </div>
            <div className="testi-card">
              <p className="testi-quote">"Bought off-plan in Dubai without visiting first — the video walkthrough and DLD checks were enough."</p>
              <div className="testi-name">EDIT_ME — Client Name</div>
              <div className="testi-loc">Dubai, UAE</div>
            </div>
            <div className="testi-card">
              <p className="testi-quote">"Foreign ownership rules in Thailand are confusing — they explained the quota before I signed anything."</p>
              <div className="testi-name">EDIT_ME — Client Name</div>
              <div className="testi-loc">Phuket, Thailand</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== LEAD CAPTURE ===== */}
      <section className="block lead-section" id="contact">
        <div className="wrap lead-grid">
          <div>
            <h2>{t("lead_title")}</h2>
            <p className="lead-note">{t("lead_note")}</p>
            <div className="security-line">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 12l4 4L21 4" />
              </svg>
              <span>{t("lead_security")}</span>
            </div>
            <a href={directWaLink} className="btn btn-brass" style={{ marginTop: 26 }} target="_blank" rel="noopener noreferrer">
              {t("lead_direct")}
            </a>
          </div>

          <form className="lead-form" ref={formRef} onSubmit={handleLeadSubmit}>
            <input type="text" name="company" className="honeypot" tabIndex={-1} autoComplete="off" />
            <div className="field-row">
              <div className="field">
                <label htmlFor="fName">{t("form_name")}</label>
                <input id="fName" name="name" type="text" required placeholder="e.g. Rohan Sharma" />
              </div>
              <div className="field">
                <label htmlFor="fPhone">{t("form_phone")}</label>
                <input id="fPhone" name="phone" type="tel" required placeholder="+91 98xxxxxxx" />
              </div>
            </div>
            <div className="field-row">
              <div className="field">
                <label htmlFor="fRegion">{t("form_region")}</label>
                <select id="fRegion" name="region" value={region} onChange={(e) => applyRegion(e.target.value as RegionKey)}>
                  <option value="in">India</option>
                  <option value="ae">UAE</option>
                  <option value="th">Thailand</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="fIntent">{t("form_intent")}</label>
                <select id="fIntent" name="intent">
                  <option value="Buy">{t("intent_buy")}</option>
                  <option value="Rent">{t("intent_rent")}</option>
                  <option value="Invest">{t("intent_invest")}</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="fBudget">{t("form_budget")}</label>
              <input id="fBudget" name="budget" type="text" placeholder="e.g. 50L–70L / AED 1.2M / ฿6M" />
            </div>
            <button type="submit" className="btn btn-brass lead-submit">{t("form_submit")}</button>
          </form>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer>
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-col">
              <h4>TEEDIN DD</h4>
              <p style={{ maxWidth: "32ch" }}>
                Cross-border property expertise across India, the UAE and Thailand. EDIT_ME — registered entity name & RERA/DLD registration numbers.
              </p>
            </div>
            <div className="footer-col">
              <h4>{t("footer_regions")}</h4>
              <ul>
                <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToTop("in"); }}>India — RERA registered</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToTop("ae"); }}>UAE — DLD certified</a></li>
                <li><a href="#" onClick={(e) => { e.preventDefault(); scrollToTop("th"); }}>Thailand — Condominium Act compliant</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t("footer_company")}</h4>
              <ul>
                <li><a href="#process">{t("nav_process")}</a></li>
                <li><a href="#trust">{t("nav_trust")}</a></li>
                <li><a href="#listings">{t("nav_listings")}</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t("footer_contact")}</h4>
              <ul>
                <li>EDIT_ME@teedindd.example</li>
                <li>EDIT_ME — India: +91 XXXXXXXXXX</li>
                <li>EDIT_ME — UAE: +971 XXXXXXXXX</li>
                <li>EDIT_ME — Thailand: +66 XXXXXXXXX</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} TEEDIN DD. All rights reserved.</span>
            <button onClick={() => setModalShown(true)}>{t("footer_cookies")}</button>
          </div>
        </div>
      </footer>

      {/* ===== WHATSAPP FLOAT ===== */}
      <a href={waLink} className="wa-float" aria-label="Chat on WhatsApp" target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1112 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1s-.6.8-.8 1c-.1.1-.3.2-.5.1a6.6 6.6 0 01-1.9-1.2 7 7 0 01-1.3-1.6c-.1-.2 0-.4.1-.5l.4-.4c.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a.9.9 0 00-.6.3 2.7 2.7 0 00-.9 2.1c0 1.2.9 2.4 1 2.6.1.2 1.8 2.8 4.4 3.8.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.4-.6 1.6-1.1.2-.5.2-1 .1-1.1-.1-.1-.2-.2-.4-.3z" />
        </svg>
      </a>

      {/* ===== COOKIE BANNER ===== */}
      <div className={`cookie-bar${cookieShown ? " show" : ""}`} role="dialog" aria-label="Cookie preferences">
        <p>{t("cookie_text")}</p>
        <div className="cookie-actions">
          <button className="btn btn-brass" onClick={acceptAll}>{t("cookie_accept")}</button>
          <button className="btn btn-outline" onClick={necessaryOnly}>{t("cookie_necessary")}</button>
          <button className="cookie-manage" onClick={() => setModalShown(true)}>{t("cookie_manage")}</button>
        </div>
      </div>

      {/* ===== COOKIE MODAL ===== */}
      <div
        className={`modal-overlay${modalShown ? " show" : ""}`}
        onClick={(e) => { if ((e.target as HTMLElement).classList.contains("modal-overlay")) setModalShown(false); }}
      >
        <div className="modal">
          <h3>{t("modal_title")}</h3>
          <div className="modal-row">
            <div>
              <div className="modal-row-title">{t("modal_necessary_title")}</div>
              <div className="modal-row-desc">{t("modal_necessary_desc")}</div>
            </div>
            <div className="toggle on disabled" />
          </div>
          <div className="modal-row">
            <div>
              <div className="modal-row-title">{t("modal_pref_title")}</div>
              <div className="modal-row-desc">{t("modal_pref_desc")}</div>
            </div>
            <button className={`toggle${prefOn ? " on" : ""}`} onClick={() => setPrefOn((v) => !v)} />
          </div>
          <div className="modal-row" style={{ borderBottom: "none" }}>
            <div>
              <div className="modal-row-title">{t("modal_analytics_title")}</div>
              <div className="modal-row-desc">{t("modal_analytics_desc")}</div>
            </div>
            <button className={`toggle${analyticsOn ? " on" : ""}`} onClick={() => setAnalyticsOn((v) => !v)} />
          </div>
          <button className="btn btn-brass modal-close-btn" onClick={saveModal}>{t("modal_save")}</button>
        </div>
      </div>
      {/* ===== POPUP LEAD MODAL ===== */}
      <div
        className={`popup-overlay${popupShown ? " show" : ""}`}
        onClick={(e) => { if ((e.target as HTMLElement).classList.contains("popup-overlay")) dismissPopup(); }}
      >
        <div className="popup-card">
          <button className="popup-close" onClick={dismissPopup} aria-label="Close">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="14" height="14">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>

          <div className="popup-badge">Free Property Consultation</div>
          <h2>Find Your Perfect Property</h2>
          <p className="popup-sub">
            Tell us what you&apos;re looking for — we&apos;ll match you with verified listings across India, UAE &amp; Thailand and reply directly on WhatsApp.
          </p>

          <form onSubmit={handlePopupSubmit}>
            <div className="popup-fields">
              <input
                className="popup-input"
                type="text"
                placeholder="Your Name"
                value={popupName}
                onChange={(e) => setPopupName(e.target.value)}
                required
              />
              <input
                className="popup-input"
                type="tel"
                placeholder="WhatsApp Number (with country code)"
                value={popupPhone}
                onChange={(e) => setPopupPhone(e.target.value)}
                required
              />
              <select
                className="popup-input popup-select"
                value={popupType}
                onChange={(e) => setPopupType(e.target.value)}
              >
                <option>House / Villa</option>
                <option>Land</option>
                <option>Condo / Apartment</option>
                <option>Commercial Property</option>
                <option>Warehouse</option>
                <option>Hotel / Resort</option>
              </select>
              <select
                className="popup-input popup-select"
                value={popupRegion}
                onChange={(e) => setPopupRegion(e.target.value)}
              >
                <option>Thailand</option>
                <option>India</option>
                <option>UAE</option>
              </select>
            </div>
            <div className="popup-cta-row">
              <button type="submit" className="popup-submit">
                Get Free Consultation
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <button type="button" className="popup-skip" onClick={dismissPopup}>Skip</button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
