const translations = {
  en: {
    hero_title: "Strike Fishing Team",
    hero_subtitle: "Adventure. Passion. Teamwork.",
    follow_us: "Follow us on Instagram",
    about_title: "About Us",
    about_text: "We are a passionate fishing team sharing our adventures, tips, and love for the water. Join us as we explore the best fishing spots and create unforgettable memories!",
    gallery_title: "Gallery",
    team_title: "Our Team",
    team_member1: "Captain John",
    team_member1_role: "Founder & Pro Angler",
    team_member2: "Alex Fisher",
    team_member2_role: "Tactics & Strategy",
    team_member3: "Maria Waters",
    team_member3_role: "Media & Community",
    contact_title: "Contact",
    contact_text: "Want to join us or have questions? Reach out via Instagram or email!",
    email_us: "Email Us",
    footer_rights: "All rights reserved."
  },
  tr: {
    hero_title: "Strike Balıkçılık Takımı",
    hero_subtitle: "Macera. Tutku. Takım Çalışması.",
    follow_us: "Instagram'da Takip Et",
    about_title: "Hakkımızda",
    about_text: "Macera, ipuçları ve suya olan sevgimizi paylaşan tutkulu bir balıkçılık takımıyız. En iyi balık avı noktalarını keşfederken bize katılın ve unutulmaz anılar biriktirin!",
    gallery_title: "Galeri",
    team_title: "Takımımız",
    team_member1: "Kaptan John",
    team_member1_role: "Kurucu & Profesyonel Balıkçı",
    team_member2: "Alex Fisher",
    team_member2_role: "Taktik & Strateji",
    team_member3: "Maria Waters",
    team_member3_role: "Medya & Topluluk",
    contact_title: "İletişim",
    contact_text: "Bize katılmak mı istiyorsunuz veya sorularınız mı var? Instagram veya e-posta ile ulaşın!",
    email_us: "Bize E-posta Gönderin",
    footer_rights: "Tüm hakları saklıdır."
  },
  ru: {
    hero_title: "Strike Рыболовная Команда",
    hero_subtitle: "Приключения. Страсть. Командная работа.",
    follow_us: "Подписывайтесь на Instagram",
    about_title: "О нас",
    about_text: "Мы — страстная рыболовная команда, делимся приключениями, советами и любовью к воде. Присоединяйтесь к нам, чтобы исследовать лучшие места для рыбалки и создавать незабываемые воспоминания!",
    gallery_title: "Галерея",
    team_title: "Наша команда",
    team_member1: "Капитан Джон",
    team_member1_role: "Основатель и профи-рыбак",
    team_member2: "Алекс Фишер",
    team_member2_role: "Тактика и стратегия",
    team_member3: "Мария Уотерс",
    team_member3_role: "Медиа и сообщество",
    contact_title: "Контакты",
    contact_text: "Хотите присоединиться или есть вопросы? Свяжитесь с нами через Instagram или по электронной почте!",
    email_us: "Написать нам",
    footer_rights: "Все права защищены."
  }
};

const switcher = document.querySelector('.language-switcher');
const buttons = switcher.querySelectorAll('button');
let currentLang = 'en';

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  buttons.forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-lang') === lang));
}

switcher.addEventListener('click', e => {
  if (e.target.tagName === 'BUTTON') {
    setLanguage(e.target.getAttribute('data-lang'));
  }
});

// Initial language
setLanguage('en');

// Simple fade-in on scroll
const animatedSections = document.querySelectorAll('section, .team-members, .gallery-grid');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

animatedSections.forEach(section => {
  observer.observe(section);
}); 