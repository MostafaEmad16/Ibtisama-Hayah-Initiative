// ================= نظام الترجمة الكامل =================

// تهيئة EmailJS (غيّر القيم أدناه من حسابك في EmailJS)
if (window.emailjs) {
  emailjs.init({
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  });
}

// بيانات الترجمة الكاملة للموقع
const translations = {
  ar: {
    // Header
    siteTitle: "ابتسامة حياة",
    
    // Hero Section
    heroTitle: "معًا نصنع الفرق 🤍",
    heroText: "مبادرة تطوعية تهدف إلى نشر الأمل وصناعة الأثر.",
    
    // Committees Section
    committeesTitle: "لجان المبادرة",
    
    // Cards
    cardHR: "👥 الموارد البشرية",
    cardHRDesc: "تنظيم المتطوعين وبناء الفريق.",
    cardPR: "🤝 العلاقات العامة",
    cardPRDesc: "التواصل وتنظيم الفعاليات.",
    cardTraining: "التنظيم",
    cardTrainingDesc: "تنظيم المبادرة",
    cardSocial: "📱 السوشيال ميديا",
    cardSocialDesc: "إدارة المحتوى والنشر.",
    cardManager: "مسؤل تنسيق المؤسسة",
    cardManagerDesc: "مسؤل تنظيم المبادرة",
    
    // Join Button
    joinBtn: "انضم إلينا",
    
    // Form Section
    formTitle: "نموذج التسجيل",
    formNamePlaceholder: "الاسم بالكامل",
    formAgePlaceholder: "السن",
    formPhonePlaceholder: "رقم الموبايل",
    formEmailPlaceholder: "البريد الإلكتروني",
    formSelectDefault: "اختر اللجنة",
    formOptionHR: "الموارد البشرية",
    formOptionPR: "العلاقات العامة",
    formOptionTraining: "مسؤل التنظيم المبادرة",
    formOptionSocial: "السوشيال ميديا",
    formSubmit: "تسجيل",
    
    // Modal
    modalClose: "×",
    
    // Footer
    footer: "© 2026 مبادرة ابتسامة حياة",
    
    // Roles Translations
    roles: {
      "Human Resources Committee": "لجنة الموارد البشرية",
      "Public Relations": "العلاقات العامة",
      "Trainer": "مدرب",
      "Assistant Trainer": "مساعد مدرب",
      "Content Creator": "صانع محتوى",
      "Vice President of the Initiative": "نائب رئيس المبادرة",
      "New Volunteer": "متطوع جديد",
      "Institution Coordinator": "منسق المؤسسة",
      "Initiative Organizer": "مسؤل التنظيم المبادرة"
    }
  },
  
  en: {
    // Header
    siteTitle: "Ibtisama Hayah Initiative",
    
    // Hero Section
    heroTitle: "Together We Make a Difference 🤍",
    heroText: "A volunteer initiative aimed at spreading hope and making an impact.",
    
    // Committees Section
    committeesTitle: "Initiative Committees",
    
    // Cards
    cardHR: "👥 Human Resources",
    cardHRDesc: "Organizing volunteers and team building.",
    cardPR: "🤝 Public Relations",
    cardPRDesc: "Communication and event organization.",
    cardTraining: "📋 Organization",
    cardTrainingDesc: "Initiative organization",
    cardSocial: "📱 Social Media",
    cardSocialDesc: "Content management and publishing.",
    cardManager: "👔 Institution Coordinator",
    cardManagerDesc: "Initiative organizer",
    
    // Join Button
    joinBtn: "Join Us",
    
    // Form Section
    formTitle: "Registration Form",
    formNamePlaceholder: "Full Name",
    formAgePlaceholder: "Age",
    formPhonePlaceholder: "Phone Number",
    formEmailPlaceholder: "Email Address",
    formSelectDefault: "Select Committee",
    formOptionHR: "Human Resources",
    formOptionPR: "Public Relations",
    formOptionTraining: "Initiative Organizer",
    formOptionSocial: "Social Media",
    formSubmit: "Register",
    
    // Modal
    modalClose: "×",
    
    // Footer
    footer: "© 2026 Ibtisama Hayah Initiative",
    
    // Roles Translations
    roles: {
      "لجنة الموارد البشرية": "Human Resources Committee",
      "العلاقات العامة": "Public Relations",
      "مدرب": "Trainer",
      "مساعد مدرب": "Assistant Trainer",
      "صانع محتوى": "Content Creator",
      "نائب رئيس المبادرة": "Vice President of the Initiative",
      "متطوع جديد": "New Volunteer",
      "منسق المؤسسة": "Institution Coordinator",
      "مسؤل التنظيم المبادرة": "Initiative Organizer"
    }
  }
};

// ================= الحالة الحالية للغة =================
let currentLang = 'ar';

// ================= دالة تغيير اللغة =================
function toggleLang() {
  console.log("Toggle language clicked. Current:", currentLang);
  
  // تغيير اللغة
  if (currentLang === 'ar') {
    currentLang = 'en';
  } else {
    currentLang = 'ar';
  }
  
  console.log("New language:", currentLang);
  
  // تغيير اتجاه الصفحة
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = currentLang;
  
  // تحديث جميع النصوص في الصفحة
  updateContent();
  
  // تحديث نص زر اللغة
  updateLangButton();
  
  // تحديث أسماء اللجان في دوال الـ onclick
  updateCommitteeNames();
  
  // منع الحدث من التكرار
  return false;
}

// ================= دالة تحديث أسماء اللجان في onclick =================
function updateCommitteeNames() {
  const cards = document.querySelectorAll('.card');
  
  // خريطة اللجان بالمفاتيح الصحيحة
  const committeeKeys = ['hr', 'pr', 'training', 'social', 'MAnager1'];
  
  cards.forEach((card, index) => {
    if (index < committeeKeys.length) {
      const key = committeeKeys[index];
      
      // أسماء اللجان حسب اللغة
      const committeeNames = {
        hr: currentLang === 'ar' ? 'الموارد البشرية' : 'Human Resources',
        pr: currentLang === 'ar' ? 'العلاقات العامة' : 'Public Relations',
        training: currentLang === 'ar' ? 'التنظيم' : 'Organization',
        social: currentLang === 'ar' ? 'السوشيال ميديا' : 'Social Media',
        MAnager1: currentLang === 'ar' ? 'التنظيم' : 'Organization'
      };
      
      // تحديث دالة onclick
      card.setAttribute('onclick', `openCommittee('${key}'); selectCommittee('${committeeNames[key]}');`);
    }
  });
}

// ================= دالة تحديث جميع المحتويات =================
function updateContent() {
  const t = translations[currentLang];
  
  // التحقق من وجود العناصر قبل تحديثها
  const titleElement = document.getElementById('title');
  if (titleElement) titleElement.innerText = t.siteTitle;
  
  // تحديث عنوان الصفحة
  document.title = currentLang === 'ar' ? 'مبادرة ابتسامة حياة' : 'Ibtisama Hayah Initiative';
  
  // تحديث Hero section
  const heroTitle = document.getElementById('heroTitle');
  if (heroTitle) heroTitle.innerText = t.heroTitle;
  
  const heroText = document.getElementById('heroText');
  if (heroText) heroText.innerText = t.heroText;
  
  // تحديث عنوان اللجان
  const committeesTitle = document.getElementById('committeesTitle');
  if (committeesTitle) committeesTitle.innerText = t.committeesTitle;
  
  // تحديث البطاقات
  const cards = document.querySelectorAll('.card');
  if (cards.length >= 5) {
    // الموارد البشرية
    const card1H3 = cards[0].querySelector('h3');
    const card1P = cards[0].querySelector('p');
    if (card1H3) card1H3.innerHTML = t.cardHR;
    if (card1P) card1P.innerText = t.cardHRDesc;
    
    // العلاقات العامة
    const card2H3 = cards[1].querySelector('h3');
    const card2P = cards[1].querySelector('p');
    if (card2H3) card2H3.innerHTML = t.cardPR;
    if (card2P) card2P.innerText = t.cardPRDesc;
    
    // التنظيم
    const card3H3 = cards[2].querySelector('h3');
    const card3P = cards[2].querySelector('p');
    if (card3H3) card3H3.innerHTML = t.cardTraining;
    if (card3P) card3P.innerText = t.cardTrainingDesc;
    
    // السوشيال ميديا
    const card4H3 = cards[3].querySelector('h3');
    const card4P = cards[3].querySelector('p');
    if (card4H3) card4H3.innerHTML = t.cardSocial;
    if (card4P) card4P.innerText = t.cardSocialDesc;
    
    // مسؤل التنسيق
    const card5H3 = cards[4].querySelector('h3');
    const card5P = cards[4].querySelector('p');
    if (card5H3) card5H3.innerHTML = t.cardManager;
    if (card5P) card5P.innerText = t.cardManagerDesc;
  }
  
  // تحديث زر الانضمام
  const joinBtn = document.querySelector('.join-btn');
  if (joinBtn) joinBtn.innerText = t.joinBtn;
  
  // تحديث نموذج التسجيل
  const formTitle = document.getElementById('formTitle');
  if (formTitle) formTitle.innerText = t.formTitle;
  
  const formInputs = document.querySelectorAll('#form input');
  if (formInputs.length >= 4) {
    if (formInputs[0]) formInputs[0].placeholder = t.formNamePlaceholder;
    if (formInputs[1]) formInputs[1].placeholder = t.formAgePlaceholder;
    if (formInputs[2]) formInputs[2].placeholder = t.formPhonePlaceholder;
    if (formInputs[3]) formInputs[3].placeholder = t.formEmailPlaceholder;
  }
  
  // تحديث قائمة اللجان في السليكت
  const select = document.getElementById('committee');
  if (select) {
    const currentValue = select.value;
    
    if (select.options.length >= 5) {
      select.options[0].text = t.formSelectDefault;
      select.options[1].text = t.formOptionHR;
      select.options[2].text = t.formOptionPR;
      select.options[3].text = t.formOptionTraining;
      select.options[4].text = t.formOptionSocial;
    }
    
    // محاولة استعادة القيمة المحددة مسبقاً
    if (currentValue) {
      // تحويل القيمة للغة المناسبة
      const valueMap = {
        'الموارد البشرية': 'Human Resources',
        'Human Resources': 'الموارد البشرية',
        'العلاقات العامة': 'Public Relations',
        'Public Relations': 'العلاقات العامة',
        'مسؤل التنظيم المبادرة': 'Initiative Organizer',
        'Initiative Organizer': 'مسؤل التنظيم المبادرة',
        'السوشيال ميديا': 'Social Media',
        'Social Media': 'السوشيال ميديا'
      };
      
      // إذا كانت القيمة موجودة في الخريطة، استخدم الترجمة المناسبة
      if (valueMap[currentValue] && currentLang === 'ar') {
        select.value = valueMap[currentValue];
      } else if (valueMap[currentValue] && currentLang === 'en') {
        select.value = currentValue;
      } else {
        select.value = currentValue;
      }
    }
  }
  
  // تحديث زر الإرسال
  const submitBtn = document.querySelector('#form button[type="submit"]');
  if (submitBtn) submitBtn.innerText = t.formSubmit;
  
  // تحديث الفوتر
  const footerText = document.getElementById('footerText');
  if (footerText) footerText.innerHTML = t.footer;
}

// ================= دالة تحديث زر اللغة =================
function updateLangButton() {
  const langButtons = document.querySelectorAll('.lang-btn');
  langButtons.forEach(btn => {
    // التأكد أن هذا هو زر اللغة وليس زر الوضع
    if (btn.classList.contains('lang-btn') && !btn.innerHTML.includes('🌙') && !btn.innerHTML.includes('☀️')) {
      btn.innerText = currentLang === 'ar' ? 'EN' : 'AR';
    }
  });
}

// ================= دالة إرسال البيانات مع الترجمة =================
async function sendData(e) {
  e.preventDefault();
  
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;
  const committee = document.getElementById("committee").value;
  
  if (!name || !age || !phone || !email || !committee) {
    alert(currentLang === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill all fields');
    return;
  }
  
  // خريطة اللجان للمفاتيح
  const map = {
    "الموارد البشرية": "hr",
    "Human Resources": "hr",
    "العلاقات العامة": "pr",
    "Public Relations": "pr",
    "مسؤل التنظيم المبادرة": "training",
    "Initiative Organizer": "training",
    "السوشيال ميديا": "social",
    "Social Media": "social",
    "التنظيم": "training",
    "Organization": "training"
  };
  
  const committeeKey = map[committee];
  
  if (committeeKey && committees[committeeKey]) {
    committees[committeeKey].members.push({
      name: name,
      role: currentLang === 'ar' ? "متطوع جديد" : "New Volunteer",
      img: "https://i.imgur.com/placeholder.png"
    });
  } else {
    alert(currentLang === 'ar' ? 'الرجاء اختيار لجنة صحيحة' : 'Please select a valid committee');
    return;
  }

  // تجهيز بيانات الإيميل
  const subject =
    currentLang === 'ar'
      ? 'تسجيل جديد في مبادرة ابتسامة حياة'
      : 'New registration in Ibtisama Hayah Initiative';

  const bodyLines =
    currentLang === 'ar'
      ? [
          `الاسم: ${name}`,
          `السن: ${age}`,
          `رقم الموبايل: ${phone}`,
          `البريد الإلكتروني: ${email}`,
          `اللجنة: ${committee}`,
        ]
      : [
          `Name: ${name}`,
          `Age: ${age}`,
          `Phone: ${phone}`,
          `Email: ${email}`,
          `Committee: ${committee}`,
        ];

  if (!window.emailjs) {
    alert(currentLang === 'ar'
      ? 'حدث خطأ في خدمة الإرسال، برجاء المحاولة لاحقًا'
      : 'Sending service error, please try again later');
    return;
  }

  try {
    await emailjs.send(
      "YOUR_EMAILJS_SERVICE_ID",
      "YOUR_EMAILJS_TEMPLATE_ID",
      {
        subject,
        message: bodyLines.join('\n'),
        volunteer_name: name,
        volunteer_age: age,
        volunteer_phone: phone,
        volunteer_email: email,
        volunteer_committee: committee,
        to_emails:
          "mamaandbabame@gmail.com,Moamensaber102@gmail.com,hassanelshaeer41@gmail.com",
      }
    );

    alert(
      currentLang === 'ar'
        ? "تم التسجيل بنجاح وتم إرسال البيانات إلى المسؤولين 💙"
        : "Successfully registered and data sent to admins 💙"
    );

    document.querySelector('form').reset();
  } catch (error) {
    console.error("EmailJS error:", error);
    alert(
      currentLang === 'ar'
        ? "تم حفظ بياناتك ولكن حدث خطأ أثناء إرسال الإيميل."
        : "Your data was saved but there was an error sending the email."
    );
  }
}

// ================= دالة فتح اللجنة مع الترجمة =================
function openCommittee(key) {
  console.log("Opening committee:", key, "Current language:", currentLang);
  
  const modal = document.getElementById("membersModal");
  const title = document.getElementById("modalTitle");
  const grid = document.getElementById("membersGrid");
  
  if (!modal || !title || !grid) {
    console.error("Modal elements not found");
    return;
  }
  
  grid.innerHTML = "";
  
  // التحقق من وجود اللجنة
  if (!committees[key]) {
    console.error("Committee not found:", key);
    return;
  }
  
  // ترجمة عنوان اللجنة
  const committeeTitles = {
    hr: currentLang === 'ar' ? "👥 الموارد البشرية" : "👥 Human Resources",
    pr: currentLang === 'ar' ? "🤝 العلاقات العامة" : "🤝 Public Relations",
    training: currentLang === 'ar' ? "📋 التنظيم" : "📋 Organization",
    social: currentLang === 'ar' ? "📱 السوشيال ميديا" : "📱 Social Media",
    MAnager1: currentLang === 'ar' ? "👔 مسؤل تنسيق المؤسسة" : "👔 Institution Coordinator"
  };
  
  title.innerText = committeeTitles[key] || committees[key].title;
  
  if (committees[key] && committees[key].members) {
    committees[key].members.forEach(m => {
      // ترجمة الدور الوظيفي إذا وجدت ترجمة
      let roleTranslated = m.role;
      
      // البحث في الترجمة
      if (translations[currentLang].roles[m.role]) {
        roleTranslated = translations[currentLang].roles[m.role];
      } else if (currentLang === 'en' && m.role.includes('لجنة')) {
        roleTranslated = m.role.replace('لجنة', 'Committee');
      } else if (currentLang === 'ar' && m.role.includes('Committee')) {
        roleTranslated = m.role.replace('Committee', 'لجنة');
      }
      
      grid.innerHTML += `
      <div class="member">
        <img src="${m.img}" alt="${m.name}" onerror="this.src='https://i.imgur.com/placeholder.png'">
        <h4>${m.name}</h4>
        <span>${roleTranslated}</span>
      </div>`;
    });
  }
  
  modal.style.display = "flex";
}

// ================= دالة إغلاق النافذة المنبثقة =================
function closeModal() {
  const modal = document.getElementById("membersModal");
  if (modal) modal.style.display = "none";
}

// ================= دالة تحديد اللجنة في النموذج =================
function selectCommittee(name) {
  console.log("Selecting committee:", name, "Current language:", currentLang);
  
  const select = document.getElementById("committee");
  if (!select) return;
  
  // خريطة الأسماء حسب اللغة
  const committeeNameMap = {
    'الموارد البشرية': currentLang === 'ar' ? 'الموارد البشرية' : 'Human Resources',
    'Human Resources': currentLang === 'ar' ? 'الموارد البشرية' : 'Human Resources',
    'العلاقات العامة': currentLang === 'ar' ? 'العلاقات العامة' : 'Public Relations',
    'Public Relations': currentLang === 'ar' ? 'العلاقات العامة' : 'Public Relations',
    'التنظيم': currentLang === 'ar' ? 'مسؤل التنظيم المبادرة' : 'Initiative Organizer',
    'Organization': currentLang === 'ar' ? 'مسؤل التنظيم المبادرة' : 'Initiative Organizer',
    'السوشيال ميديا': currentLang === 'ar' ? 'السوشيال ميديا' : 'Social Media',
    'Social Media': currentLang === 'ar' ? 'السوشيال ميديا' : 'Social Media'
  };
  
  // الحصول على الاسم المناسب للغة الحالية
  const selectedValue = committeeNameMap[name] || name;
  
  // البحث عن الخيار المناسب في القائمة
  for (let i = 0; i < select.options.length; i++) {
    if (select.options[i].text === selectedValue) {
      select.selectedIndex = i;
      break;
    }
  }
}

// ================= دالة التمرير للنموذج =================
function goToForm() {
  const form = document.getElementById("form");
  if (form) {
    form.scrollIntoView({ behavior: "smooth" });
  }
}

// ================= Animation Observer =================
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));

// ================= Committees Data =================
const committees = {
  hr: {
    title: "👥 الموارد البشرية",
    members: [
      {
        name: "منة الله محمد منصور",
        role: "Human Resources Committee",
        img: "img/menna2.jpg"
      },
      {
        name: "هديه عاطف كمال",
        role: "Human Resources Committee",
        img: "img/hadia.jpg"
      }
    ]
  },

  pr: {
    title: "🤝 العلاقات العامة",
    members: [
      {
        name: "منة الله حسين أحمد",
        role: "Public Relations",
        img: "img/menna.jpg"
      },
      {
        name: "مؤمن صابر السيد أحمد",
        role: "Public Relations",
        img: "img/momen.jpg"
      }
    ]
  },

  training: {
    title: "📋 التنظيم",
    members: [
      {
        name: "سعيد مجدي سعيد",
        role: "Trainer",
        img: "img/saied.jpg"
      },
      {
        name: "هشام عبد الوهاب محمد صبحي",
        role: "Assistant Trainer",
        img: "img/hesham.jpg"
      }
    ]
  },

  social: {
    title: "📱 السوشيال ميديا",
    members: [
      {
        name: "عبد الرحمن احمد عبد الباسط",
        role: "Content Creator",
        img: "img/abdelrahman.jpg"
      }
    ]
  },
  
  MAnager1: {
    title: "👔 مسؤل تنسيق المؤسسة",
    members: [
      {
        name: "محمود محمد عبدالسلام",
        role: "Vice President of the Initiative",
        img: "img/mahmoud.jpg"
      },
      {
        name: "حسن محمد الشاعر",
        role: "Institution Coordinator",
        img: "img/hassan.jpg"
      }
    ]
  }
};

// ================= دالة تغيير الوضع (داكن/فاتح) =================
function toggleMode() {
  document.body.classList.toggle("dark");
  
  // تغيير نص زر الوضع
  const modeBtn = document.querySelectorAll('.lang-btn');
  modeBtn.forEach(btn => {
    if (btn.innerHTML.includes('🌙') || btn.innerHTML.includes('☀️')) {
      if (document.body.classList.contains('dark')) {
        btn.innerHTML = '☀️';
      } else {
        btn.innerHTML = '🌙';
      }
    }
  });
}

// ================= Reveal on Scroll =================
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

// ================= تهيئة الصفحة =================
document.addEventListener('DOMContentLoaded', function() {
  console.log("Page loaded, initializing...");
  
  // تعيين اللغة الافتراضية
  currentLang = 'ar';
  document.documentElement.dir = 'rtl';
  document.documentElement.lang = 'ar';
  
  // تحديث جميع المحتويات
  updateContent();
  
  // تحديث أسماء اللجان في onclick
  updateCommitteeNames();
  
  // تحديث أزرار اللغة
  updateLangButton();
  
  console.log("Initialization complete. Current language:", currentLang);
});

// ================= التأكد من تحميل الدوال بشكل صحيح =================
console.log("Script loaded. toggleLang function exists:", typeof toggleLang === 'function');