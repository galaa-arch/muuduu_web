/* ===== I18N DICTIONARY ===== */
const I18N = {
  mn: {
    nav_benefits: "Давуу тал", nav_solutions: "Шийдэл", nav_process: "Үйл явц",
    nav_projects: "Төслүүд", nav_faq: "Асуулт", nav_contact: "Холбоо барих",
    nav_cta: "Үнийн санал авах",

    hero_eyebrow: "Цэвэр эрчим хүч · Улаанбаатар & түүнээс цааш",
    hero_title_1: "Нарны эрчим хүч —",
    hero_title_2: "таны барилгын ирээдүй",
    hero_body: "Орон сууц, томоохон барилгад зориулсан нарны эрчим хүчний системийг зураг төслөөс эхлээд угсралт, хяналт хүртэл бид бүрэн хариуцна. Цахилгааны зардлаа бууруулж, эрчим хүчээр бие даагаарай.",
    hero_cta_primary: "Үнэгүй тооцоо авах",
    hero_cta_secondary: "Шийдлүүд үзэх",
    hero_live: "Одоогийн үйлдвэрлэл",

    stat_installed: "Суурилуулсан хүчин чадал",
    stat_projects: "Дууссан төсөл",
    stat_years: "Жилийн туршлага",
    stat_warranty: "Гүйцэтгэлийн баталгаа", stat_warranty_unit: "жил",

    benefits_label: "Давуу тал",
    benefits_title: "Яагаад нарны эрчим хүч вэ?",
    benefits_sub: "Нэг удаагийн хөрөнгө оруулалт — олон жилийн хэмнэлт, тогтвортой эрчим хүч, өсөн нэмэгдэх үл хөдлөх хөрөнгийн үнэ цэнэ.",
    benefit_1_t: "Цахилгааны зардал буурна",
    benefit_1_d: "Сарын төлбөрөө 70–90% хүртэл бууруулж, илүүдэл эрчим хүчээ сүлжээнд буцаан зарах боломжтой.",
    benefit_2_t: "Эрчим хүчний бие даалт",
    benefit_2_d: "Батерейтай систем нь цахилгаан тасрах үед ч таны байшинг тасралтгүй цахилгаанаар хангана.",
    benefit_3_t: "Үл хөдлөхийн үнэ цэнэ",
    benefit_3_d: "Нарны системтэй барилга нь зах зээл дээр илүү өндөр үнэлгээтэй, эрэлттэй байдаг.",
    benefit_4_t: "Байгальд ээлтэй",
    benefit_4_d: "Жил бүр хэдэн тонн CO₂ ялгаруулалтыг бууруулж, ирээдүй хойч үед цэвэр орчинг үлдээнэ.",
    benefit_5_t: "Засвар багатай",
    benefit_5_d: "Хөдлөх эд анги багатай тул жилд нэг удаагийн үзлэгээр 25+ жил найдвартай ажиллана.",
    benefit_6_t: "Хурдан нөхөгдөнө",
    benefit_6_d: "Дунджаар 5–7 жилд хөрөнгө оруулалт нөхөгдөж, дараагийн 18+ жил цэвэр хэмнэлт болно.",

    solutions_label: "Шийдэл",
    solutions_title: "Бид юу хийдэг вэ?",
    solutions_sub: "Жижиг сууцнаас эхлээд том оффис, агуулах, үйлдвэр хүртэл — таны хэрэгцээнд тохирсон бүрэн шийдэл.",
    solution_badge: "Эрэлттэй",
    solution_1_t: "Орон сууцны систем",
    solution_1_d: "Гэр, хувийн сууцанд зориулсан дээврийн нарны систем. Цахилгааны зардлаа бууруулах хамгийн хялбар арга.",
    solution_1_f1: "Дээврийн угсралт", solution_1_f2: "3–15 kW багц", solution_1_f3: "Аппликейшнаас хяналт",
    solution_2_t: "Том барилгын систем",
    solution_2_d: "Оффис, агуулах, үйлдвэр, олон айлын байранд зориулсан хүчин чадал ихтэй системийн зураг төсөл, угсралт.",
    solution_2_f1: "20 kW – 1 MW+", solution_2_f2: "Гурван фазын систем", solution_2_f3: "Инженерийн тооцоо",
    solution_3_t: "Батерей хадгалалт",
    solution_3_d: "Өдөртөө хадгалсан эрчим хүчээ шөнө буюу тасалдлын үед ашиглах батерейтай нөөц шийдэл.",
    solution_3_f1: "Литийн батерей", solution_3_f2: "Нөөц тэжээл", solution_3_f3: "Ухаалаг хуваарилалт",
    solution_4_t: "Хяналт ба засвар",
    solution_4_d: "Системийн ажиллагааг 24/7 хянаж, тогтмол үзлэг хийж, ямар ч асуудлыг түргэн шуурхай шийднэ.",
    solution_4_f1: "Алсын хяналт", solution_4_f2: "Жилийн үзлэг", solution_4_f3: "Баталгаат засвар",

    process_label: "Үйл явц",
    process_title: "Хэрхэн ажилладаг вэ?",
    process_sub: "Эхний уулзалтаас систем асах хүртэл бүх алхмыг бид мэргэжлийн түвшинд, ил тод гүйцэтгэнэ.",
    process_cta: "Эхлэхэд бэлэн үү?",
    step_1_t: "Зөвлөгөө ба үзлэг",
    step_1_d: "Газар дээр нь очиж дээвэр, цахилгаан хэрэглээг үнэлж, үнэгүй зөвлөгөө өгнө.",
    step_2_t: "Зураг төсөл ба үнэ",
    step_2_d: "Таны хэрэгцээнд тохирсон системийн загвар, тооцоо, ил тод үнийн саналыг гаргана.",
    step_3_t: "Угсралт",
    step_3_d: "Гэрчилгээтэй баг панель, инвертер, холболтыг стандартын дагуу хурдан угсарна.",
    step_4_t: "Асаалт ба хяналт",
    step_4_d: "Системийг турших, асаах, аппликейшнд холбож, тасралтгүй хяналт тохируулна.",

    product_label: "Систем",
    product_title: "Өндөр хүчин чадалтай нарны систем",
    product_sub: "Дэлхийн тэргүүлэгч үйлдвэрлэгчдийн монокристалл панель, найдвартай инвертер, ухаалаг хяналтын систем — нэг бүрэн багцад.",
    spec_panel: "Панель", spec_eff: "Үр ашиг", spec_inverter: "Инвертер",
    spec_battery: "Батерей", spec_warranty: "Баталгаа", spec_warranty_v: "25 жил гүйцэтгэл",
    spec_monitor: "Хяналт", spec_monitor_v: "Гар утасны апп",
    pf_1: "Цас, мөндөрт тэсвэртэй", pf_2: "Хүйтэн уур амьсгалд оновчтой",
    pf_3: "Хурдан угсралт", pf_4: "Ухаалаг хяналт", pf_cta: "Багцын үнэ авах",

    projects_label: "Төслүүд",
    projects_title: "Бидний хэрэгжүүлсэн ажил",
    projects_sub: "Орон сууцнаас аж үйлдвэр хүртэл — найдвартай ажиллаж буй системүүд.",
    proj_1_tag: "Орон сууц", proj_1_t: "Хувийн сууц · 8 kW", proj_1_d: "Дээврийн систем, батерей нөөцтэй",
    proj_2_tag: "Аж ахуй", proj_2_t: "Агуулах · 120 kW", proj_2_d: "Гурван фазын сүлжээнд холбосон",
    proj_3_tag: "Оффис", proj_3_t: "Оффис барилга · 60 kW", proj_3_d: "Ухаалаг хяналттай, hybrid",
    proj_4_tag: "Үйлдвэр", proj_4_t: "Үйлдвэрийн дээвэр · 400 kW", proj_4_d: "Том масштабын инженерийн шийдэл",

    savings_title: "Жилд хэдэн төгрөг хэмнэх вэ?",
    savings_sub: "Системийн хэмжээ, цахилгааны хэрэглээнээс хамаарч хэмнэлт өөр өөр. Бид таны барилгад тохирсон бодит тооцоог үнэгүй гаргаж өгнө.",
    savings_cta: "Миний хэмнэлтийг тооцох",
    figure_1: "Цахилгааны зардал буурна", figure_yr: "жил", figure_2: "Хөрөнгө нөхөгдөх хугацаа",
    figure_yr2: "жил", figure_3: "Системийн ашиглалт",

    reviews_label: "Үйлчлүүлэгчид",
    reviews_title: "Тэд юу хэлдэг вэ?",
    review_1: "\"Сарын цахилгааны төлбөр бараг тэг боллоо. Угсралт хурдан, баг маш мэргэжлийн байсан.\"",
    review_1_n: "Б. Мөнхбаяр", review_1_l: "Хувийн сууц · Улаанбаатар",
    review_2: "\"Манай агуулахын дээвэр дээр 120 kW систем суурилуулсан. Тооцоо, гүйцэтгэл бүгд амласан ёсоор.\"",
    review_2_n: "Д. Оюунчимэг", review_2_l: "Агуулах · Дархан",
    review_3: "\"Цахилгаан тасрахад ч асуудалгүй болсон. Аппликейшнаасаа бүх зүйлийг хянаж байгаа нь гайхалтай.\"",
    review_3_n: "Г. Батбаяр", review_3_l: "Оффис · Эрдэнэт",

    faq_label: "Түгээмэл асуулт",
    faq_title: "Таны асуултад хариулъя",
    faq_sub: "Хариултаа олсонгүй юу? Бидэнтэй шууд холбогдвол баяртайгаар хариулна.",
    faq_1_q: "Систем ямар хугацаанд хөрөнгөө нөхөх вэ?",
    faq_1_a: "Дунджаар 5–7 жилд хөрөнгө оруулалт нөхөгддөг. Үүний дараа системийн үлдсэн 18+ жил нь цэвэр хэмнэлт болно. Хэрэглээ их байх тусам нөхөх хугацаа богиносдог.",
    faq_2_q: "Үүлэрхэг, хүйтэн өдөр ажиллах уу?",
    faq_2_a: "Тийм. Панель нь гэрэлд ажилладаг тул үүлэрхэг өдөр ч эрчим хүч үйлдвэрлэнэ. Үнэндээ хүйтэн, нартай уур амьсгал нь панелийн үр ашгийг нэмэгдүүлдэг.",
    faq_3_q: "Цахилгаан тасрахад ажиллах уу?",
    faq_3_a: "Батерейтай (hybrid) системтэй бол тийм. Өдөртөө хадгалсан эрчим хүчээ цахилгаан тасрах үед автоматаар ашиглаж, чухал хэрэглээгээ тасралтгүй хангана.",
    faq_4_q: "Засвар үйлчилгээ хэр их шаардлагатай вэ?",
    faq_4_a: "Маш бага. Хөдлөх эд анги бараг байхгүй тул жилд нэг удаагийн үзлэг, цэвэрлэгээ хангалттай. Бид системийг алсаас хянаж, шаардлагатай үед урьдчилан мэдэгдэнэ.",
    faq_5_q: "Угсралт хэр удах вэ?",
    faq_5_a: "Орон сууцны систем ихэвчлэн 1–3 өдөрт угсардаг. Том барилгын төсөл хэмжээнээсээ хамаарч хэдэн долоо хоног үргэлжилж болно. Тодорхой хугацааг зураг төслийн үед мэдэгдэнэ.",

    contact_label: "Холбоо барих",
    contact_title: "Үнэгүй тооцоо аваарай",
    contact_sub: "Маягтыг бөглөхөд бид 24 цагийн дотор тантай холбогдож, барилгад тань тохирсон шийдэл, үнийн саналыг хүргэнэ.",
    contact_phone: "Утас", contact_email: "И-мэйл", contact_address: "Хаяг",
    contact_address_v: "[Хот, Дүүрэг, Хороо]", contact_hours: "Ажлын цаг",
    contact_hours_v: "Дав–Бям · 09:00–18:00",
    form_name: "Нэр", form_name_ph: "Таны нэр", form_phone: "Утасны дугаар",
    form_email: "И-мэйл", form_type: "Барилгын төрөл",
    form_type_0: "Сонгоно уу...", form_type_1: "Орон сууц / хувийн байшин",
    form_type_2: "Оффис / худалдааны байр", form_type_3: "Агуулах / үйлдвэр", form_type_4: "Бусад",
    form_msg: "Нэмэлт мэдээлэл", form_msg_ph: "Дээврийн хэмжээ, сарын цахилгааны төлбөр, байршил гэх мэт...",
    form_submit: "Илгээх", form_sending: "Илгээж байна...", form_error: "Алдаа гарлаа. Дахин оролдоно уу.",
    form_success: "Таны хүсэлт амжилттай илгээгдлээ. Бид удахгүй холбогдох болно!",

    footer_about: "Орон сууц, томоохон барилгад зориулсан нарны эрчим хүчний системийн мэргэжлийн нийлүүлэгч.",
    footer_links: "Холбоос", footer_services: "Үйлчилгээ", footer_rights: "Бүх эрх хуулиар хамгаалагдсан.",
    float_call: "Залгах", float_quote: "Үнэ авах"
  },
  en: {
    nav_benefits: "Benefits", nav_solutions: "Solutions", nav_process: "Process",
    nav_projects: "Projects", nav_faq: "FAQ", nav_contact: "Contact",
    nav_cta: "Get a quote",

    hero_eyebrow: "Clean energy · Ulaanbaatar & beyond",
    hero_title_1: "Solar power —",
    hero_title_2: "the future of your building",
    hero_body: "We deliver solar energy systems for homes and large buildings end to end — from design and installation to monitoring. Cut your electricity bills and take charge of your own power.",
    hero_cta_primary: "Get a free estimate",
    hero_cta_secondary: "Explore solutions",
    hero_live: "Live production",

    stat_installed: "Capacity installed",
    stat_projects: "Projects completed",
    stat_years: "Years of experience",
    stat_warranty: "Performance warranty", stat_warranty_unit: "yrs",

    benefits_label: "Benefits",
    benefits_title: "Why go solar?",
    benefits_sub: "One investment — years of savings, reliable power, and rising property value.",
    benefit_1_t: "Lower electricity bills",
    benefit_1_d: "Cut your monthly bill by up to 70–90% and sell surplus energy back to the grid.",
    benefit_2_t: "Energy independence",
    benefit_2_d: "A battery system keeps your home powered even during grid outages.",
    benefit_3_t: "Higher property value",
    benefit_3_d: "Buildings with solar are valued higher and sell faster on the market.",
    benefit_4_t: "Better for the planet",
    benefit_4_d: "Cut several tonnes of CO₂ every year and leave a cleaner world for the next generation.",
    benefit_5_t: "Low maintenance",
    benefit_5_d: "With almost no moving parts, a single yearly check keeps it running reliably for 25+ years.",
    benefit_6_t: "Fast payback",
    benefit_6_d: "On average the investment pays for itself in 5–7 years, then 18+ years of pure savings.",

    solutions_label: "Solutions",
    solutions_title: "What we do",
    solutions_sub: "From small homes to large offices, warehouses and factories — a complete solution tailored to you.",
    solution_badge: "Popular",
    solution_1_t: "Residential systems",
    solution_1_d: "Rooftop solar for houses and private homes. The simplest way to cut your electricity costs.",
    solution_1_f1: "Rooftop install", solution_1_f2: "3–15 kW packages", solution_1_f3: "App monitoring",
    solution_2_t: "Large-building systems",
    solution_2_d: "High-capacity design and installation for offices, warehouses, factories and apartment blocks.",
    solution_2_f1: "20 kW – 1 MW+", solution_2_f2: "Three-phase systems", solution_2_f3: "Engineering analysis",
    solution_3_t: "Battery storage",
    solution_3_d: "Store the energy you generate by day to use at night or during outages.",
    solution_3_f1: "Lithium battery", solution_3_f2: "Backup power", solution_3_f3: "Smart distribution",
    solution_4_t: "Monitoring & service",
    solution_4_d: "We monitor your system 24/7, run regular checks and resolve any issue fast.",
    solution_4_f1: "Remote monitoring", solution_4_f2: "Annual inspection", solution_4_f3: "Warranty service",

    process_label: "Process",
    process_title: "How it works",
    process_sub: "From the first visit to switch-on, every step is handled professionally and transparently.",
    process_cta: "Ready to start?",
    step_1_t: "Consultation & survey",
    step_1_d: "We visit your site, assess the roof and energy use, and give free advice.",
    step_2_t: "Design & quote",
    step_2_d: "We produce a system design, calculations and a transparent quote tailored to you.",
    step_3_t: "Installation",
    step_3_d: "Our certified team installs the panels, inverter and wiring quickly, to standard.",
    step_4_t: "Activation & monitoring",
    step_4_d: "We test, switch on, connect the app and set up continuous monitoring.",

    product_label: "System",
    product_title: "High-performance solar system",
    product_sub: "Monocrystalline panels from leading manufacturers, reliable inverters and smart monitoring — in one complete package.",
    spec_panel: "Panel", spec_eff: "Efficiency", spec_inverter: "Inverter",
    spec_battery: "Battery", spec_warranty: "Warranty", spec_warranty_v: "25-year performance",
    spec_monitor: "Monitoring", spec_monitor_v: "Mobile app",
    pf_1: "Snow & hail resistant", pf_2: "Optimised for cold climates",
    pf_3: "Fast installation", pf_4: "Smart monitoring", pf_cta: "Get package pricing",

    projects_label: "Projects",
    projects_title: "Work we've delivered",
    projects_sub: "From homes to industry — systems running reliably in the field.",
    proj_1_tag: "Residential", proj_1_t: "Private home · 8 kW", proj_1_d: "Rooftop system with battery backup",
    proj_2_tag: "Commercial", proj_2_t: "Warehouse · 120 kW", proj_2_d: "Three-phase, grid-connected",
    proj_3_tag: "Office", proj_3_t: "Office building · 60 kW", proj_3_d: "Hybrid with smart monitoring",
    proj_4_tag: "Industrial", proj_4_t: "Factory roof · 400 kW", proj_4_d: "Large-scale engineered solution",

    savings_title: "How much could you save a year?",
    savings_sub: "Savings depend on your system size and electricity use. We'll prepare a real estimate for your building, free of charge.",
    savings_cta: "Calculate my savings",
    figure_1: "Lower electricity costs", figure_yr: "yrs", figure_2: "Payback period",
    figure_yr2: "yrs", figure_3: "System lifespan",

    reviews_label: "Customers",
    reviews_title: "What they say",
    review_1: "\"My monthly bill is almost zero now. The install was fast and the team was very professional.\"",
    review_1_n: "B. Munkhbayar", review_1_l: "Private home · Ulaanbaatar",
    review_2: "\"They installed a 120 kW system on our warehouse roof. Every estimate and result was exactly as promised.\"",
    review_2_n: "D. Oyunchimeg", review_2_l: "Warehouse · Darkhan",
    review_3: "\"Power outages are no longer a problem. Monitoring everything from the app is fantastic.\"",
    review_3_n: "G. Batbayar", review_3_l: "Office · Erdenet",

    faq_label: "FAQ",
    faq_title: "Your questions, answered",
    faq_sub: "Didn't find your answer? Reach out and we'll be glad to help.",
    faq_1_q: "How long until the system pays for itself?",
    faq_1_a: "On average, the investment pays back in 5–7 years. After that, the remaining 18+ years are pure savings. The more energy you use, the shorter the payback.",
    faq_2_q: "Does it work on cloudy, cold days?",
    faq_2_a: "Yes. Panels run on daylight, so they produce energy even on cloudy days. In fact, cold sunny climates actually improve panel efficiency.",
    faq_3_q: "Will it work during a power outage?",
    faq_3_a: "With a battery (hybrid) system, yes. It automatically uses the energy stored during the day to keep your essential loads running through an outage.",
    faq_4_q: "How much maintenance does it need?",
    faq_4_a: "Very little. With almost no moving parts, an annual inspection and cleaning is enough. We monitor your system remotely and alert you before issues arise.",
    faq_5_q: "How long does installation take?",
    faq_5_a: "Residential systems usually take 1–3 days. Larger projects can run several weeks depending on size. We confirm the exact timeline during the design stage.",

    contact_label: "Contact",
    contact_title: "Get a free estimate",
    contact_sub: "Fill in the form and we'll get back to you within 24 hours with a solution and quote tailored to your building.",
    contact_phone: "Phone", contact_email: "Email", contact_address: "Address",
    contact_address_v: "[City, District, Khoroo]", contact_hours: "Hours",
    contact_hours_v: "Mon–Sun · 09:00–18:00",
    form_name: "Name", form_name_ph: "Your name", form_phone: "Phone number",
    form_email: "Email", form_type: "Building type",
    form_type_0: "Select...", form_type_1: "Home / private house",
    form_type_2: "Office / retail space", form_type_3: "Warehouse / factory", form_type_4: "Other",
    form_msg: "Additional details", form_msg_ph: "Roof size, monthly electricity bill, location, etc...",
    form_submit: "Send", form_sending: "Sending...", form_error: "Something went wrong. Please try again.",
    form_success: "Your request was sent successfully. We'll be in touch shortly!",

    footer_about: "A professional provider of solar energy systems for homes and large buildings.",
    footer_links: "Links", footer_services: "Services", footer_rights: "All rights reserved.",
    float_call: "Call", float_quote: "Quote"
  }
};

/* ===== LANGUAGE TOGGLE ===== */
const langToggle = document.getElementById('langToggle');
let currentLang = localStorage.getItem('lang') || 'mn';

function applyLang(lang) {
  const dict = I18N[lang];
  if (!dict) return;
  currentLang = lang;
  document.documentElement.lang = lang;
  localStorage.setItem('lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] != null) el.textContent = dict[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] != null) el.setAttribute('placeholder', dict[key]);
  });

  document.querySelectorAll('.lang-opt').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
}

langToggle.addEventListener('click', () => applyLang(currentLang === 'mn' ? 'en' : 'mn'));
applyLang(currentLang);

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ===== MOBILE MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
let menuOpen = false;

function toggleMenu(open) {
  menuOpen = open;
  navLinks.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', open);
  const spans = hamburger.querySelectorAll('span');
  if (open) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
}

document.addEventListener('click', e => {
  if (menuOpen && !navbar.contains(e.target)) toggleMenu(false);
});
hamburger.addEventListener('click', () => toggleMenu(!menuOpen));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuOpen) toggleMenu(false); });

/* ===== FLOAT BAR HIDE NEAR CONTACT ===== */
const floatBar = document.getElementById('floatBar');
const contactSection = document.getElementById('contact');
if (contactSection) {
  new IntersectionObserver(entries => {
    entries.forEach(entry => floatBar.classList.toggle('hidden', entry.isIntersecting));
  }, { threshold: 0.2 }).observe(contactSection);
}

/* ===== ACTIVE NAV HIGHLIGHT ===== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.getAttribute('id');
  });
  navAnchors.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
}
window.addEventListener('scroll', updateActiveNav, { passive: true });

/* ===== FAQ ACCORDION ===== */
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const answer = item.querySelector('.faq-a');
    const isOpen = btn.getAttribute('aria-expanded') === 'true';

    document.querySelectorAll('.faq-q').forEach(other => {
      if (other !== btn) {
        other.setAttribute('aria-expanded', 'false');
        other.closest('.faq-item').querySelector('.faq-a').style.maxHeight = null;
      }
    });

    btn.setAttribute('aria-expanded', String(!isOpen));
    answer.style.maxHeight = isOpen ? null : answer.scrollHeight + 'px';
  });
});

/* ===== SCROLL REVEAL ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

/* ===== HERO LIVE READOUT (subtle animation) ===== */
const liveKw = document.getElementById('liveKw');
if (liveKw && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => {
    const val = (5.8 + Math.random() * 1.4).toFixed(1);
    liveKw.textContent = val;
  }, 2200);
}

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', async e => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  const btnText = btn.querySelector('.btn-text');
  const dict = I18N[currentLang];
  const action = contactForm.getAttribute('action') || '';
  const hasFormspree = action.includes('formspree.io') && !action.includes('YOUR_FORM_ID');

  btn.disabled = true;
  btnText.textContent = dict.form_sending;

  try {
    if (hasFormspree) {
      const res = await fetch(action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error('Network error');
    } else {
      await new Promise(r => setTimeout(r, 1200));
    }
    formSuccess.classList.add('visible');
    contactForm.reset();
    setTimeout(() => formSuccess.classList.remove('visible'), 7000);
  } catch {
    btnText.textContent = dict.form_error;
    setTimeout(() => { btnText.textContent = dict.form_submit; }, 3000);
  } finally {
    btn.disabled = false;
    if (btnText.textContent === dict.form_sending) btnText.textContent = dict.form_submit;
  }
});
