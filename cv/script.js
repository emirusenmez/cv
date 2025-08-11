// Aktif bölüm bağlantısını vurgulama
(function highlightActiveNav() {
  const links = Array.from(document.querySelectorAll('.nav-link'));
  const sections = links
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.3, 0.6, 1] });

  sections.forEach(sec => observer.observe(sec));
})();

// Mobil üst bar yüksekliğini ayarla (sidebar mobilde üstte)
(function setHeaderHeightVar() {
  const root = document.documentElement;
  const sidebar = document.getElementById('sidebar');
  const resize = () => {
    const isMobile = window.matchMedia('(max-width: 900px)').matches;
    root.style.setProperty('--header-height', isMobile ? `${sidebar.offsetHeight}px` : '0px');
  };
  window.addEventListener('load', resize);
  window.addEventListener('resize', resize);
  const mo = new MutationObserver(resize);
  mo.observe(sidebar, { childList: true, subtree: true });
})();

// Mobil menü aç/kapa (gerekirse)
(function mobileToggle() {
  const btn = document.getElementById('mobileToggle');
  const sidebar = document.getElementById('sidebar');
  if (!btn || !sidebar) return;
  let open = false;
  const toggle = () => {
    open = !open;
    sidebar.style.transform = open ? 'translateY(0)' : '';
  };
  btn.addEventListener('click', toggle);
})();

// Görsel üzerine gelince tam ekran göster; tıklayınca kapat
(function imageOverlay() {
  const overlay = document.getElementById('imgOverlay');
  const overlayImg = document.getElementById('imgOverlayImg');
  const overlayVideo = document.getElementById('imgOverlayVideo');
  const overlayClose = document.getElementById('imgOverlayClose');
  if (!overlay || !overlayImg || !overlayVideo || !overlayClose) return;

  const openImage = (src) => {
    overlayVideo.pause();
    overlayVideo.removeAttribute('src');
    overlayImg.src = src;
    overlayImg.style.display = 'block';
    overlayVideo.style.display = 'none';
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
  };
  const openVideo = (src) => {
    overlayImg.removeAttribute('src');
    overlayImg.style.display = 'none';
    overlayVideo.src = src;
    overlayVideo.style.display = 'block';
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
  };
  const closeOverlay = () => {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    overlayImg.removeAttribute('src');
    overlayVideo.pause();
    overlayVideo.removeAttribute('src');
  };

  document.querySelectorAll('.thumb.hover-zoom').forEach(el => {
    el.addEventListener('click', () => openImage(el.getAttribute('src')));
  });
  document.querySelectorAll('video.thumb').forEach(v => {
    v.addEventListener('click', (e) => {
      // Posteri veya videoyu tam ekranda aç
      e.preventDefault();
      const src = v.getAttribute('src');
      if (src) openVideo(src);
    });
  });

  overlayClose.addEventListener('click', closeOverlay);
})();

// Dil toggling (TR <-> EN)
(function languageToggle() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;
  let isEN = false;

  const setTR = () => {
    document.getElementById('nav-about').textContent = 'Hakkımda';
    document.getElementById('nav-experience').textContent = 'Deneyimler';
    document.getElementById('nav-education').textContent = 'Eğitimlerim';
    document.getElementById('nav-projects').textContent = 'Yapılan İşler';
    document.getElementById('nav-contact').textContent = 'İletişim';
    document.getElementById('h2-about').textContent = 'Hakkımda';
    document.getElementById('about-p1').textContent = 'Efe Emir Üşenmez, 2002 İstanbul doğumluyum. İstanbul Topkapı Üniversitesi Bilgisayar Mühendisliği (2020–2024) mezunuyum. 2024 yılında Malta’da English Path ile İngilizce seviyemi B1’e yükselttim. Data Cleaning ve Data Mining konusunda deneyimliyim; yapay zeka teknolojilerini yakından takip ediyor ve bu alanda yetkinliklerimi geliştiriyorum.';
    document.getElementById('about-p2').textContent = 'Profesyonel hayatımda, ölçeklenebilir ve kullanıcı odaklı çözümler üretmeye odaklanıyorum. Demirören Medya’da Hürriyet, Milliyet ve CNN Türk için web ve servis geliştirme süreçlerinde yer aldım. The Max Media’da 14’ten fazla projeyi baştan sona yönettim. Modüler arayüz tasarımı, performans optimizasyonu, SEO, gerçek zamanlı veri akışları ve AI‑powered production pipelines alanlarında güçlü becerilerimle, hızlı, sürdürülebilir ve ölçülebilir ürünler ortaya koyuyorum.';
    document.getElementById('h2-experience').textContent = 'Deneyimler';
    document.getElementById('exp-demiroren-h').textContent = 'Demirören Medya — Yazılım Geliştirici';
    document.getElementById('exp-demiroren-summary').textContent = 'Demirören Medya bünyesinde Hürriyet, Milliyet ve CNN Türk için uçtan uca web/servis geliştirmeleri yaptım. Ölçeklenebilir mimari, modüler bileşen tasarımı, performans ve SEO optimizasyonlarına odaklandım.';
    document.getElementById('exp-demiroren-list').innerHTML = '<li>Hesaplama Araçları: Çok kategorili (finans, eğitim, sağlık, zaman) modüler hesaplayıcı altyapısı</li><li>Ulusal Basın Feed: Haber kaynakları yayına girer girmez panelde gerçek zamanlı listeleme</li><li>Oyunlar Lobi: Yayınlar için oyun giriş/lobi arayüzü ve içerik yönetimi</li><li>İSKİ Verileri Entegrasyonu: Baraj doluluk verilerinin çekilmesi ve Milliyet’te haberleştirilmesi</li>';
    document.getElementById('exp-maxmedia-h').textContent = 'The Max Media — Yazılım Geliştirici';
    document.getElementById('exp-maxmedia-list').innerHTML = '<li>14+ WordPress kurulum ve devreye alma; tema özelleştirme ve eklenti entegrasyonları</li><li>Bakım, güvenlik güncellemeleri, performans (cache/optimizasyon) ve SEO düzenlemeleri</li><li>Müşteri içerik akışları, çok dilli yapı ve form/CRM entegrasyonları</li>';
    document.getElementById('h2-education').textContent = 'Eğitimlerim';
    document.getElementById('edu-uni-h').textContent = 'İstanbul Topkapı Üniversitesi — Bilgisayar Mühendisliği';
    document.getElementById('edu-uni-meta').textContent = '2020 — 2024 · Lisans';
    document.getElementById('edu-uni-ul').innerHTML = '<li>Bitirme projesi ve seçmeli dersler ağırlıklı olarak web uygulamaları ve ölçeklenebilir mimariler</li>';
    document.getElementById('edu-ep-h').textContent = 'English Path Malta — İngilizce Dil Eğitimi';
    document.getElementById('edu-ep-meta').textContent = '2024 · Malta';
    document.getElementById('edu-ep-ul').innerHTML = '<li>Genel İngilizce eğitimi; seviye: B1</li>';
    document.getElementById('h2-projects').textContent = 'Yapılan İşler Demirören Medya';
    document.getElementById('h2-contact').textContent = 'İletişim';
    document.getElementById('location').textContent = 'Konum: İstanbul, Türkiye';
    document.getElementById('email1').textContent = 'E-posta: efemirusenmez@gmail.com';
    document.getElementById('email2').textContent = 'E-posta: emir.usenmez@hurriyet.com.tr';
    document.getElementById('email-send').textContent = 'E-posta Gönder';
    btn.textContent = 'EN';
  };

  const setEN = () => {
    document.getElementById('nav-about').textContent = 'About';
    document.getElementById('nav-experience').textContent = 'Experience';
    document.getElementById('nav-education').textContent = 'Education';
    document.getElementById('nav-projects').textContent = 'Projects';
    document.getElementById('nav-contact').textContent = 'Contact';
    document.getElementById('h2-about').textContent = 'About';
    document.getElementById('about-p1').textContent = 'I am Efe Emir Üşenmez from Istanbul (born 2002). I graduated in Computer Engineering from Istanbul Topkapi University (2020–2024) and improved my English to B1 at English Path Malta in 2024. I have hands-on experience in Data Cleaning and Data Mining, and I actively expand my skills in AI.';
    document.getElementById('about-p2').textContent = 'I focus on building scalable, user-centric solutions. I have contributed to web and service development for Hürriyet, Milliyet and CNN Türk at Demirören Media. Previously, I led 14+ projects end-to-end at The Max Media. My strengths include modular UI architecture, performance optimization, SEO, real-time data flows and AI‑powered production pipelines, delivering fast, sustainable and measurable products.';
    document.getElementById('h2-experience').textContent = 'Experience';
    document.getElementById('exp-demiroren-h').textContent = 'Demirören Media — Software Developer';
    document.getElementById('exp-demiroren-summary').textContent = 'Built end-to-end web/services for Hürriyet, Milliyet and CNN Türk; focused on scalable architecture, modular components, performance and SEO.';
    document.getElementById('exp-demiroren-list').innerHTML = '<li>Calculators Platform: multi-category modular infrastructure</li><li>National News Feed: real-time aggregation panel</li><li>Games Lobby: entry UI for publishers</li><li>ISKI Integration: reservoir data ingestion and news automation</li>';
    document.getElementById('exp-maxmedia-h').textContent = 'The Max Media — Software Developer';
    document.getElementById('exp-maxmedia-list').innerHTML = '<li>14+ WordPress setups; theme customization and plugin integrations</li><li>Maintenance, security updates, performance and SEO improvements</li><li>Content flows, multi-language setup and form/CRM integrations</li>';
    document.getElementById('h2-education').textContent = 'Education';
    document.getElementById('edu-uni-h').textContent = 'Istanbul Topkapi University — Computer Engineering';
    document.getElementById('edu-uni-meta').textContent = '2020 — 2024 · Bachelor';
    document.getElementById('edu-uni-ul').innerHTML = '<li>Capstone and electives focused on web applications and scalable architectures</li>';
    document.getElementById('edu-ep-h').textContent = 'English Path Malta — English Language Program';
    document.getElementById('edu-ep-meta').textContent = '2024 · Malta';
    document.getElementById('edu-ep-ul').innerHTML = '<li>General English; level: B1</li>';
    document.getElementById('h2-projects').textContent = 'Projects Demirören Media';
    document.getElementById('h2-contact').textContent = 'Contact';
    document.getElementById('location').textContent = 'Location: Istanbul, Türkiye';
    document.getElementById('email1').textContent = 'Email: efemirusenmez@gmail.com';
    document.getElementById('email2').textContent = 'Email: emir.usenmez@hurriyet.com.tr';
    document.getElementById('email-send').textContent = 'Send Email';
    btn.textContent = 'TR';
  };

  btn.addEventListener('click', () => {
    isEN = !isEN;
    if (isEN) setEN(); else setTR();
  });
})();

