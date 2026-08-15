(function () {
  'use strict';

  const idText = {
    'Home': 'Beranda', 'Properties': 'Properti', 'Property Details': 'Detail Properti',
    'Contact Us': 'Hubungi Kami', 'Schedule a visit': 'Jadwalkan kunjungan',
    'Single Property': 'Detail Properti', 'Featured': 'Unggulan',
    'Best Appartment & Sea view': 'Apartemen Terbaik dengan Pemandangan Laut',
    'Video View': 'Video Properti', 'Get Closer View & Different Feeling': 'Lihat Lebih Dekat dan Rasakan Suasananya',
    'Buildings': 'Bangunan', 'Finished Now': 'Telah Selesai', 'Years': 'Tahun',
    'Experience': 'Pengalaman', 'Awwards': 'Penghargaan', 'Won 2023': 'Diraih 2023',
    'Best Deal': 'Penawaran Terbaik', 'Find Your Best Deal Right Now!': 'Temukan Penawaran Terbaik Anda Sekarang!',
    'Appartment': 'Apartemen', 'Apartment': 'Apartemen', 'Apparment': 'Apartemen',
    'Villa House': 'Rumah Vila', 'Luxury Villa': 'Vila Mewah', 'Modern Condo': 'Kondominium Modern',
    'Total Flat Space': 'Total Luas Unit', 'Floor number': 'Nomor lantai', 'Number of rooms': 'Jumlah kamar',
    'Parking Available': 'Parkir Tersedia', 'Payment Process': 'Proses Pembayaran',
    'Contract Ready': 'Kontrak Siap', 'Contract': 'Kontrak', 'Payment': 'Pembayaran',
    'Safety': 'Keamanan', '24/7 Under Control': 'Diawasi 24/7', 'Yes': 'Ya',
    'Bedrooms:': 'Kamar Tidur:', 'Bathrooms:': 'Kamar Mandi:', 'Area:': 'Luas:',
    'Floor:': 'Lantai:', 'Parking:': 'Parkir:',
    'We Provide The Best Property You Like': 'Kami Menyediakan Properti Terbaik untuk Anda',
    'Extra Info About Property': 'Informasi Tambahan Tentang Properti',
    'Detail Info About Villa': 'Informasi Detail Tentang Vila',
    'Detail Info About New Villa': 'Informasi Detail Tentang Vila Baru',
    'Extra Info About Penthouse': 'Informasi Tambahan Tentang Penthouse',
    'All Info About Apartment': 'Semua Informasi Tentang Apartemen',
    'Phone Number': 'Nomor Telepon', 'Business Email': 'Email Bisnis',
    'Full Name': 'Nama Lengkap', 'Email Address': 'Alamat Email', 'Subject': 'Subjek',
    'Message': 'Pesan', 'Send Message': 'Kirim Pesan',
    'Get In Touch With Our Agents': 'Mari Terhubung dengan Tim Kami',
    'Hurry!': 'Segera!', 'Get the Best Villa for you': 'Dapatkan vila terbaik untuk Anda',
    'Be Quick!': 'Jangan Lewatkan!', 'Get the best villa in town': 'Dapatkan vila terbaik di kota',
    'Act Now!': 'Bertindak Sekarang!', 'Get the highest level penthouse': 'Dapatkan penthouse kelas terbaik'
  };

  const contactText = {
    id: {
      home: 'Beranda', properties: 'Properti', propertyDetails: 'Detail Properti', contactUs: 'Hubungi Kami',
      shortAddress: '18 Office Park, Jakarta Selatan',
      contactIntro: 'Kami siap membantu menjawab pertanyaan Anda. Hubungi kami melalui telepon, email, atau kunjungi kantor kami di 18 Office Park, Jakarta Selatan.',
      phoneNumber: 'Nomor Telepon', businessEmail: 'Email Bisnis',
      officeAddress: '18 Office Park - Jl. TB Simatupang No.18, RT.2/RW.1, Kebagusan, Pasar Minggu, Jakarta Selatan, DKI Jakarta 12520',
      footerDescription: 'Mitra terpercaya untuk menemukan properti yang sesuai dengan kebutuhan Anda.',
      quickLinks: 'Menu Utama', contactInfo: 'Informasi Kontak',
      footerAddress: '18 Office Park, Jl. TB Simatupang No.18, Kebagusan, Pasar Minggu, Jakarta Selatan 12520',
      copyright: 'Copyright © 2026 Tramatek. Hak cipta dilindungi.'
    },
    en: {
      home: 'Home', properties: 'Properties', propertyDetails: 'Property Details', contactUs: 'Contact Us',
      shortAddress: '18 Office Park, South Jakarta',
      contactIntro: 'We are ready to answer your questions. Contact us by phone or email, or visit our office at 18 Office Park, South Jakarta.',
      phoneNumber: 'Phone Number', businessEmail: 'Business Email',
      officeAddress: '18 Office Park - Jl. TB Simatupang No.18, RT.2/RW.1, Kebagusan, Pasar Minggu, South Jakarta, Jakarta 12520',
      footerDescription: 'Your trusted partner for finding a property that fits your needs.',
      quickLinks: 'Quick Links', contactInfo: 'Contact Information',
      footerAddress: '18 Office Park, Jl. TB Simatupang No.18, Kebagusan, Pasar Minggu, South Jakarta 12520',
      copyright: 'Copyright © 2026 Tramatek. All rights reserved.'
    }
  };

  const titles = {
    'index.html': ['Beranda | Tramatek', 'Home | Tramatek'],
    'properties.html': ['Daftar Properti | Tramatek', 'Properties | Tramatek'],
    'property-details.html': ['Detail Properti | Tramatek', 'Property Details | Tramatek'],
    'contact.html': ['Hubungi Kami | Tramatek', 'Contact Us | Tramatek']
  };
  const originals = [];

  function addMenu() {
    const menu = document.querySelector('.main-nav .nav');
    if (!menu) return;
    const last = menu.lastElementChild;
    ['id', 'en'].forEach(function (lang) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = '#'; link.id = 'lang-' + lang; link.textContent = lang.toUpperCase();
      link.setAttribute('aria-label', lang === 'id' ? 'Gunakan Bahasa Indonesia' : 'Use English');
      link.addEventListener('click', function (event) { event.preventDefault(); setLanguage(lang); });
      li.appendChild(link); menu.insertBefore(li, last);
    });
  }

  function collectText() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue.trim() || /^(SCRIPT|STYLE)$/.test(node.parentElement.tagName) || node.parentElement.closest('[data-i18n]')) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) originals.push({ node: node, value: node.nodeValue });
  }

  function translate(value) {
    const clean = value.trim();
    const translated = idText[clean] || clean.replace(/\bspots\b/g, 'tempat').replace(/\bcars\b/g, 'mobil').replace(/Bedrooms:/g, 'Kamar Tidur:').replace(/Bathrooms:/g, 'Kamar Mandi:').replace(/Area:/g, 'Luas:').replace(/Floor:/g, 'Lantai:').replace(/Parking:/g, 'Parkir:');
    return value.match(/^\s*/)[0] + translated + value.match(/\s*$/)[0];
  }

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    originals.forEach(function (entry) { entry.node.nodeValue = lang === 'id' ? translate(entry.value) : entry.value; });
    document.querySelectorAll('[data-i18n]').forEach(function (element) {
      const value = contactText[lang][element.dataset.i18n]; if (value) element.textContent = value;
    });
    const page = location.pathname.split('/').pop() || 'index.html';
    if (titles[page]) document.title = titles[page][lang === 'id' ? 0 : 1];
    document.getElementById('lang-id').classList.toggle('active', lang === 'id');
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');
    localStorage.setItem('siteLanguage', lang);
  }

  addMenu(); collectText(); setLanguage(localStorage.getItem('siteLanguage') === 'en' ? 'en' : 'id');
}());
