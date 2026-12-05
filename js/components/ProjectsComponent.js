/**
 * ProjectsComponent.js
 * Encapsulates the Featured Projects section:
 * - 3D Pixelated Rotating Coin Showcase (Three.js WebGL with NearestFilter & MeshBasicMaterial for pure colors)
 * - 3D Turntable Carousel Coverflow Selector (Orbital coverflow with 4 projects)
 * - 2-Mode View System: Selection Mode -> Detail Hub Mode
 * - 3 Sub-tabs: Deskripsi (scrollable), Foto & Galeri (scrollable), Tech Stack & Tim (scrollable)
 * - Keychains for primary stack + Badges for secondary technologies
 * - Touch swipe guard for keychain rack and full keyboard accessibility.
 */

import * as THREE from 'three';
import { createExtrudedLogoGeometry } from '../utils/logoData.js';

export class ProjectsComponent {
  constructor(isMobileDevice = false) {
    this.isMobileDevice = isMobileDevice;

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.coin = null;
    this.frontMat = null;
    this.backMat = null;
    this.rimMat = null;

    this.currentProjIndex = 0;
    this.isDragging = false;
    this.spinVelocity = 0;
    this.isDetailOpen = false;

    this.projectsData = [
      {
        id: 'darkim',
        title: 'DARKIM',
        shape: 'rect',
        subtitle: 'Deteksi Barcode Pada Makanan Minuman Kemasan untuk Analisis Resiko Kandungan pada Penderita Hipertensi dan Diabetes',
        logoTexture: 'assets/projects/darkim_pixel.png',
        logoRaw: 'assets/projects/darkim_raw.png',
        themeColor: '#00d084',
        accentColor: '#00d084',
        rimColor: 0x18181b,
        description: 'Aplikasi inovatif pemindai barcode produk makanan dan minuman kemasan untuk menganalisis risiko kandungan gizi (gula, garam, lemak/natrium) bagi penderita hipertensi dan diabetes secara instan, akurat, dan mudah dipahami.',
        highlights: [
          'Deteksi instan barcode kemasan via kamera dengan ekstraksi data nutrisi presisi',
          'Penilaian risiko kesehatan otomatis yang disesuaikan untuk penderita hipertensi & diabetes',
          'Rekomendasi alternatif konsumsi yang lebih sehat berdasarkan profil nutrisi produk'
        ],
        liveUrl: null,
        repoUrl: 'https://github.com/nfkhrie26/darkim',
        photos: [
          { title: 'Tampilan Utama Pemindai & Analisis', image: 'assets/project-ui/darkim/darkim-app.png', color: '#00d084' },
          { title: 'Pemindai Kamera & Input Kemasan Produk', image: 'assets/project-ui/darkim/darkim-scanner.png', color: '#00874e' },
          { title: 'Laporan Analisis Risiko & Tabel Zat Gizi', image: 'assets/project-ui/darkim/darkim-analisis.png', color: '#00aa64' }
        ],
        techStack: ['nextjs', 'tailwind', 'sql', 'python'],
        otherTech: ['FastAPI', 'OpenFoodFacts API'],
        team: [
          { name: 'Muhammad Prima Yudhistira', role: 'Project Manager & Frontend Developer' },
          { name: 'Naufal Fakhrie', role: 'Frontend Developer' },
          { name: 'Arya Prasetya Putra Albani', role: 'ML Engineer' }
        ]
      },
      {
        id: 'medigo',
        title: 'MediGo',
        shape: 'circle',
        subtitle: 'Portal Informasi Fasilitas Kesehatan dan Forum Diskusi Publik untuk sekitar Jabodetabek',
        logoTexture: 'assets/projects/medigo_pixel.png',
        logoRaw: 'assets/projects/medigo_raw.png',
        themeColor: '#0c5c84',
        accentColor: '#179bb8',
        rimColor: 0x179bb8,
        description: 'Portal informasi digital dan forum interaktif publik yang menghadirkan direktori fasilitas kesehatan (faskes) terpadu di wilayah Jabodetabek, rute navigasi cepat menuju faskes terdekat, serta ruang diskusi terbuka bagi masyarakat.',
        highlights: [
          'Direktori faskes se-Jabodetabek dengan pemetaan interaktif Leaflet JS & navigasi rute',
          'Forum diskusi publik interaktif untuk bertukar pengalaman dan informasi layanan medis',
          'Integrasi asisten cerdas Gemini API untuk konsultasi dan pencarian rujukan cepat'
        ],
        liveUrl: 'https://medigo.free.nf',
        repoUrl: 'https://github.com/misaelfpd/medigo',
        photos: [
          { title: 'Landing Page MediGo', image: 'assets/project-ui/medigo/landing-page.png', color: '#0c5c84' },
          { title: 'Beranda Utama & Dashboard', image: 'assets/project-ui/medigo/beranda.png', color: '#0c4a6e' },
          { title: 'Peta Interaktif Sebaran Faskes', image: 'assets/project-ui/medigo/peta-faskes.png', color: '#0284c7' },
          { title: 'Pencarian & Filter Faskes Terdekat', image: 'assets/project-ui/medigo/pencarian.png', color: '#0369a1' },
          { title: 'Detail Fasilitas Kesehatan & Layanan', image: 'assets/project-ui/medigo/detail-faskes.png', color: '#075985' },
          { title: 'Forum Komunitas Publik', image: 'assets/project-ui/medigo/forum.png', color: '#0369a1' },
          { title: 'Detail Percakapan Utas Forum', image: 'assets/project-ui/medigo/detail-forum.png', color: '#0284c7' },
          { title: 'Asisten Virtual AI MediBot', image: 'assets/project-ui/medigo/medibot-ai-chatbot.png', color: '#0ea5e9' }
        ],
        techStack: ['laravel', 'bootstrap', 'sql', 'python'],
        otherTech: ['Gemini API', 'Leaflet js'],
        team: [
          { name: 'Muhammad Prima Yudhistira', role: 'Project Manager & Frontend Developer' },
          { name: 'Raden Mas Galih Pradityo', role: 'Backend Developer' },
          { name: 'Misael Feodora Pranata Dauhan', role: 'UI/UX Designer' },
          { name: 'Osanna Patricia Limbong', role: 'Data Engineer & Quality Assurance' }
        ]
      },
      {
        id: 'beabot',
        title: 'Beabot',
        shape: 'circle',
        subtitle: 'Platform AI Persiapan Wawancara & Review Esai Beasiswa',
        logoTexture: 'assets/projects/purple_app_pixel.png',
        logoRaw: 'assets/projects/purple_app_raw.png',
        themeColor: '#6b21a8',
        accentColor: '#9333ea',
        rimColor: 0x9333ea,
        description: 'Platform persiapan beasiswa berbasis kecerdasan buatan yang berfokus pada simulasi wawancara beasiswa interaktif menggunakan Voice AI Agent secara real-time, serta dilengkapi fitur review esai otomatis untuk membantu calon penerima beasiswa menyempurnakan aplikasi mereka.',
        highlights: [
          'Simulasi wawancara beasiswa interaktif real-time berbasis suara alami dengan latensi rendah bertenaga VAPI Voice AI',
          'Fitur AI Essay Review untuk menganalisis struktur, kesesuaian kriteria seleksi, dan memberikan rekomendasi revisi esai beasiswa',
          'Penilaian cerdas & umpan balik mendalam bertenaga model Gemini API untuk meningkatkan kesiapan dan rasa percaya diri kandidat',
          'Arsitektur web modern berbasis Next.js, backend Express JS, dan manajemen database SQL terstruktur'
        ],
        liveUrl: null,
        repoUrl: 'https://github.com/primaaaaa/beabot-frontend',
        photos: [
          { title: 'Landing Page Beabot', image: 'assets/project-ui/beabot/landing-page.png', color: '#581c87' },
          { title: 'Dashboard Simulasi Wawancara', image: 'assets/project-ui/beabot/Beabot-dashboard.png', color: '#6b21a8' },
          { title: 'Ruang Wawancara AI Voice Real-Time', image: 'assets/project-ui/beabot/interview-room.png', color: '#7e22ce' },
          { title: 'Formulir Konfigurasi Simulasi Interview', image: 'assets/project-ui/beabot/Form Interview.png', color: '#6b21a8' },
          { title: 'Fitur & Layanan (Halaman About Us)', image: 'assets/project-ui/beabot/Beabot-about us.png', color: '#581c87' }
        ],
        techStack: ['nextjs', 'bootstrap', 'sql'],
        otherTech: ['Express JS', 'Gemini API key', 'VAPI AI Voice Agent'],
        team: [
          { name: 'Muhammad Prima Yudhistira', role: 'Project Manager & Frontend Developer' },
          { name: 'Rafid Wahyu Aditya', role: 'Backend Developer' },
          { name: 'Rifaldi', role: 'UI/UX Designer' }
        ]
      },
      {
        id: 'luwihaja-hill',
        title: 'Website Reservasi Luwihaja Hill',
        shape: 'circle',
        subtitle: 'Sistem Reservasi & Informasi Pariwisata Luwihaja Hill',
        logoTexture: 'assets/projects/villa_air_pixel.png',
        logoRaw: 'assets/projects/villa_air_raw.png',
        themeColor: '#2b5834',
        accentColor: '#38a169',
        rimColor: 0xe2a03f,
        description: 'Platform web komprehensif yang dirancang untuk mempermudah calon wisatawan menjelajahi keindahan Luwihaja Hill serta melakukan reservasi akomodasi Villa Air secara instan dengan kalender ketersediaan interaktif dan konfirmasi otomatis.',
        highlights: [
          'Sistem reservasi kamar & kalkulasi tarif real-time berbasis tanggal menginap',
          'Sistem review kamar dari pelanggan serta panduan fasilitas yang tersedia di Luwihaja Hill',
          'Integrasi rute lokasi dan panduan wisata terintegrasi di kawasan Luwihaja Hill'
        ],
        liveUrl: null,
        repoUrl: 'https://github.com/primaaaaa/luwihaja-hill',
        photos: [
          { title: 'Beranda & Informasi Utama', image: 'assets/project-ui/luwihaja-hill/home beranda.png', color: '#1f4325' },
          { title: 'Katalog Pilihan Tipe Akomodasi', image: 'assets/project-ui/luwihaja-hill/Akomodasi.png', color: '#275830' },
          { title: 'Detail Informasi & Review Kamar', image: 'assets/project-ui/luwihaja-hill/Detail Akomodasi (1).png', color: '#2f693b' },
          { title: 'Panduan Fasilitas Luwihaja Hill', image: 'assets/project-ui/luwihaja-hill/Fasilitas.png', color: '#1e3f24' },
          { title: 'Pemilihan Tanggal & Booking Villa', image: 'assets/project-ui/luwihaja-hill/Booking Villa.png', color: '#275830' },
          { title: 'Formulir Konfirmasi Reservasi Tamu', image: 'assets/project-ui/luwihaja-hill/reservais.png', color: '#31693a' },
          { title: 'Validasi Input Data Reservasi', image: 'assets/project-ui/luwihaja-hill/validasi input Detail Akomodasi.png', color: '#2b5834' }
        ],
        techStack: ['laravel', 'bootstrap', 'sql'],
        otherTech: [],
        team: [
          { name: 'Rafi Fakhrie Alaudin', role: 'Project Manager' },
          { name: 'Muhammad Prima Yudhistira', role: 'Frontend Developer' },
          { name: 'Aretta Dwi Hapsari', role: 'Frontend Developer' },
          { name: 'Alhamid Adriansyah', role: 'Backend Developer' }
        ]
      },
      {
        id: 'wertugo',
        title: 'Wertugo',
        shape: 'contour',
        subtitle: 'Aplikasi Rekomendasi Spot Wisata di Sekitar Anda',
        logoTexture: 'assets/projects/wertugo_pixel.png',
        logoRaw: 'assets/projects/wertugo_raw.png',
        themeColor: '#16a34a',
        accentColor: '#f97316',
        rimColor: 0xf97316,
        description: 'Aplikasi cerdas rekomendasi dan pemandu spot wisata sekitar yang membantu pelancong menemukan destinasi rekreasi menarik, fasilitas lengkap, dan rute perjalanan terbaik dengan navigasi peta interaktif.',
        highlights: [
          'Rekomendasi spot wisata berbasis lokasi geografis pengguna (geolocation)',
          'Katalog objek wisata terpadu dengan ulasan, fasilitas, dan panduan rute',
          'Sinkronisasi data real-time berbasis NoSQL MongoDB dengan backend responsif'
        ],
        liveUrl: null,
        repoUrl: 'https://github.com/azariabenGhub/WertugoMobile',
        photos: [
          { title: 'Beranda Eksplorasi Wisata', image: 'assets/project-ui/wertugo/Beranda (2).png', color: '#14532d' },
          { title: 'Halaman Utama Pengguna (Home)', image: 'assets/project-ui/wertugo/Home (User).png', color: '#c2410c' },
          { title: 'Pencarian Destinasi (Place Seeking)', image: 'assets/project-ui/wertugo/Place Seeking (User).png', color: '#15803d' },
          { title: 'Halaman Pendaftaran Akun', image: 'assets/project-ui/wertugo/Register.png', color: '#16a34a' }
        ],
        techStack: ['laravel', 'mongodb', 'bootstrap'],
        otherTech: ['Java'],
        team: [
          { name: 'Muhammad Prima Yudhistira', role: 'Web Developer & Backend Developer' },
          { name: 'Arya Prasetya Putra Albani', role: 'Web Developer & UI/UX' },
          { name: 'Ben Azaria', role: 'Mobile Developer' }
        ]
      },
      {
        id: 'bogorsehat',
        title: 'BogorSehat',
        shape: 'contour',
        subtitle: 'Portal Informasi Fasilitas Kesehatan di Kota dan Kabupaten Bogor',
        logoTexture: 'assets/projects/bogorsehat_pixel.png',
        logoRaw: 'assets/projects/bogorsehat_raw.png',
        themeColor: '#0d9488',
        accentColor: '#0284c7',
        rimColor: 0x0284c7,
        description: 'Portal informasi terpadu dan direktori fasilitas kesehatan (rumah sakit, puskesmas, klinik) di wilayah Kota dan Kabupaten Bogor untuk mempermudah masyarakat mengakses layanan medis terdekat secara cepat, akurat, dan terpercaya.',
        highlights: [
          'Direktori komprehensif faskes se-Kota & Kabupaten Bogor dengan pemetaan lokasi dan klasifikasi layanan',
          'Sistem pencarian dan filter cepat faskes terdekat berbasis lokasi pengguna (geolocation)',
          'Arsitektur web modern performa tinggi dengan Next.js & Tailwind CSS, ditenagai backend Python dan database SQL terstruktur'
        ],
        liveUrl: null,
        repoUrl: 'https://github.com/Haitsam06/BogorSehat',
        photos: [
          { title: 'Beranda Utama BogorSehat', image: 'assets/project-ui/bogor-sehat/Beranda (1).png', color: '#0d9488' },
          { title: 'Peta Interaktif Faskes', image: 'assets/project-ui/bogor-sehat/Peta Interaktif.png', color: '#0284c7' },
          { title: 'Pencarian & Filter Faskes', image: 'assets/project-ui/bogor-sehat/Cari Faskes.png', color: '#0f766e' },
          { title: 'Detail Fasilitas Kesehatan', image: 'assets/project-ui/bogor-sehat/Detail Faskes.png', color: '#0369a1' },
          { title: 'Forum Diskusi Komunitas', image: 'assets/project-ui/bogor-sehat/Forum Diskusi.png', color: '#0284c7' }
        ],
        techStack: ['nextjs', 'tailwind', 'python', 'sql'],
        otherTech: [],
        team: [
          { name: 'Muhammad Prima Yudhistira', role: 'Project Manager' },
          { name: 'Haitsam Izzaturahman', role: 'Frontend Developer' },
          { name: 'Rafid Wahyu Aditya', role: 'Backend Developer dan Data Engineer' },
          { name: 'Cahyaning Sessa Lestari', role: 'UI/UX dan Quality Assurance' }
        ]
      },
      {
        id: 'sipeka',
        title: 'SiPeka',
        shape: 'contour',
        subtitle: 'Sistem Informasi Prediksi Volume Pengangkutan Sampah pada Badan Air DKI Jakarta',
        logoTexture: 'assets/projects/sipeka_pixel.png',
        logoRaw: 'assets/projects/sipeka_raw.png',
        themeColor: '#15803d',
        accentColor: '#f97316',
        rimColor: 0x15803d,
        description: 'Aplikasi web berbasis Laravel 13 dan FastAPI untuk memantau titik saluran PHB, sungai, dan waduk, memprediksi volume pengangkutan sampah harian (m³) menggunakan model Machine Learning PySpark LinearRegression, serta mengestimasi kebutuhan armada truk dan personil UPK Badan Air di 5 wilayah DKI Jakarta.',
        highlights: [
          'Prediksi volume pengangkutan sampah harian (m³) dan estimasi kebutuhan armada truk serta personil UPK Badan Air di 5 wilayah DKI Jakarta',
          'Integrasi model Machine Learning PySpark LinearRegression via FastAPI dengan fallback otomatis Python CLI Bridge (NumPy & h5py)',
          'Pemantauan 974 titik saluran PHB/sungai/waduk lengkap dengan pencarian, input laporan lapangan, dan rute GIS interaktif Leaflet'
        ],
        liveUrl: null,
        repoUrl: 'https://github.com/primaaaaa/si-peka',
        photos: [
          { title: 'Ringkasan Dashboard SiPeka', image: 'assets/project-ui/sipeka/dashboard.png', color: '#15803d' },
          { title: 'Prediksi Volume Sampah & Armada', image: 'assets/project-ui/sipeka/prediksi-sampah.png', color: '#f97316' },
          { title: 'Daftar Titik Pantau & Kedaruratan', image: 'assets/project-ui/sipeka/daftar-titik-pantau.png', color: '#166534' },
          { title: 'Peta Sebaran Titik Badan Air', image: 'assets/project-ui/sipeka/peta-titik.png', color: '#15803d' },
          { title: 'Pengecekan Rute GIS Titik Badan Air', image: 'assets/project-ui/sipeka/pengecekan-rute-titik-badan-air.png', color: '#ea580c' },
          { title: 'Penginputan Laporan Lapangan', image: 'assets/project-ui/sipeka/Penginputan Laporan.png', color: '#16a34a' }
        ],
        techStack: ['laravel', 'tailwind', 'sql', 'python'],
        otherTech: ['Apache Spark', 'Google Colab'],
        team: [
          { name: 'Muhammad Prima Yudhistira', role: 'Project Manager, QA, Web Developer' },
          { name: 'Raditya Hafiz Utomo', role: 'UI/UX - Web Developer' },
          { name: 'Arya Prasetya Putra Albani', role: 'Machine Learning Engineer' },
          { name: 'Anandra Dandi Anugrah', role: 'Machine Learning Engineer' }
        ]
      }
    ];

    this.currentPhotoIndex = 0;
    this.isPhotoModalOpen = false;

    this.initScene();
    this.initEventListeners();
    this.renderProjectSelector();
    this.switchProject(0, false);
    this.updateMobileLayout();
  }

  initScene() {
    const canvas = document.getElementById('projCanvas');
    const wrapper = document.getElementById('projCanvasWrapper');
    if (!canvas || !wrapper) return;

    this.scene = new THREE.Scene();

    const w = wrapper.clientWidth || 320;
    const h = wrapper.clientHeight || 340;

    this.camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 100);
    this.camera.position.set(0, 0, 3.8);

    const dpr = this.isMobileDevice
      ? Math.min(window.devicePixelRatio, 1.25)
      : Math.min(window.devicePixelRatio, 2);

    this.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: !this.isMobileDevice,
      alpha: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setClearColor(0x000000, 0);

    // Lighting for metallic rim
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.6);
    this.scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(2.5, 3.5, 3.5);
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(-2.5, 2.5, -2.5);
    this.scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0xfef3c7, 1.0);
    fillLight.position.set(0, -2.5, 2.5);
    this.scene.add(fillLight);

    // Preload textures with NearestFilter for authentic crisp pixel-art!
    const loader = new THREE.TextureLoader();
    this.projTextures = this.projectsData.map(p => {
      const tex = loader.load(p.logoTexture);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      return tex;
    });

    this.projBackTextures = this.projectsData.map(p => {
      const tex = loader.load(p.logoTexture);
      tex.magFilter = THREE.NearestFilter;
      tex.minFilter = THREE.NearestFilter;
      tex.generateMipmaps = false;
      tex.center.set(0.5, 0.5);
      tex.rotation = Math.PI;
      return tex;
    });

    // Build exact extruded contour 3D geometries for each logo (thickness follows logo silhouette!)
    this.logoGeometries = {};
    this.projectsData.forEach(p => {
      this.logoGeometries[p.id] = createExtrudedLogoGeometry(p.id);
    });

    const initialProj = this.projectsData[0];
    this.rimMat = new THREE.MeshStandardMaterial({
      color: initialProj.rimColor,
      metalness: 0.85,
      roughness: 0.22
    });

    // Pure unbleached colors with MeshBasicMaterial (eliminates white specular glare/veil!)
    this.frontMat = new THREE.MeshBasicMaterial({
      map: this.projTextures[0],
      transparent: true,
      alphaTest: 0.05
    });
    this.backMat = new THREE.MeshBasicMaterial({
      map: this.projTextures[0],
      transparent: true,
      alphaTest: 0.05
    });

    // Mesh setup: [0: rim/edge thickness, 1: front face, 2: back face]
    const initialGeo = this.logoGeometries[initialProj.id];
    this.coin = new THREE.Mesh(initialGeo, [this.rimMat, this.frontMat, this.backMat]);
    this.scene.add(this.coin);

    this.updateTransform();

    // 360° Drag Interaction on Canvas
    let isDown = false;
    let prevX = 0;
    let prevY = 0;

    const onPointerDown = (clientX, clientY) => {
      isDown = true;
      this.isDragging = true;
      prevX = clientX;
      prevY = clientY;
    };

    const onPointerMove = (clientX, clientY) => {
      if (!isDown || !this.coin) return;
      const dx = clientX - prevX;
      const dy = clientY - prevY;
      prevX = clientX;
      prevY = clientY;

      this.coin.rotation.y += dx * 0.015;
      this.coin.rotation.x += dy * 0.01;
      this.coin.rotation.x = Math.max(-0.6, Math.min(0.6, this.coin.rotation.x));
    };

    const onPointerUp = () => {
      if (isDown) {
        isDown = false;
        this.isDragging = false;
        if (this.coin) {
          const resetX = () => {
            if (!this.isDragging && Math.abs(this.coin.rotation.x) > 0.01) {
              this.coin.rotation.x *= 0.85;
              requestAnimationFrame(resetX);
            } else if (!this.isDragging) {
              this.coin.rotation.x = 0;
            }
          };
          resetX();
        }
      }
    };

    canvas.addEventListener('mousedown', (e) => onPointerDown(e.clientX, e.clientY));
    window.addEventListener('mousemove', (e) => onPointerMove(e.clientX, e.clientY));
    window.addEventListener('mouseup', onPointerUp);

    canvas.addEventListener('touchstart', (e) => {
      if (e.touches.length > 0) onPointerDown(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener('touchend', onPointerUp);
  }

  updateMobileLayout() {
    const isMobile = window.innerWidth <= 900;
    const stageCard = document.querySelector('.proj-stage-card');
    const stageCol = document.querySelector('.proj-col-stage');
    const headerMain = document.querySelector('.proj-header-main');

    if (isMobile && stageCard && headerMain && stageCard.parentElement !== headerMain) {
      headerMain.prepend(stageCard);
      this.updateTransform();
    } else if (!isMobile && stageCard && stageCol && stageCard.parentElement !== stageCol) {
      stageCol.appendChild(stageCard);
      this.updateTransform();
    }
  }

  updateTransform() {
    const wrapper = document.getElementById('projCanvasWrapper');
    if (!wrapper || !this.renderer || !this.camera) return;

    const isMobile = window.innerWidth <= 900;
    const w = wrapper.clientWidth || (isMobile ? 82 : 320);
    const h = wrapper.clientHeight || (isMobile ? 72 : 340);

    this.camera.position.z = isMobile ? 4.8 : 4.4;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  renderProjectSelector() {
    const track = document.getElementById('projectSelectorTrack');
    if (!track) return;

    track.innerHTML = this.projectsData.map((p, idx) => `
      <button type="button" class="proj-selector-item" data-index="${idx}" aria-label="Lihat projek ${p.title}">
        <div class="proj-coin-3d ${p.shape === 'rect' ? 'is-rect' : ''}">
          <div class="proj-coin-spin">
            <div class="proj-coin-face" style="background-image: url('${p.logoTexture}')"></div>
          </div>
          <div class="proj-coin-shadow"></div>
        </div>
        <div class="proj-selector-info">
          <span class="proj-selector-title">${p.title}</span>
        </div>
      </button>
    `).join('');

    track.querySelectorAll('.proj-selector-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        if (this.suppressSelectorClick) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        const idx = parseInt(btn.getAttribute('data-index'), 10);
        if (isNaN(idx)) return;

        if (idx !== this.currentProjIndex) {
          this.switchProject(idx, true);
        } else {
          this.openProjectDetail(idx);
        }
      });
    });

    this.updateSelectorPositions();
  }

  updateSelectorPositions() {
    const track = document.getElementById('projectSelectorTrack');
    if (!track) return;

    const items = track.querySelectorAll('.proj-selector-item');
    const total = this.projectsData.length;
    items.forEach((item, idx) => {
      item.classList.remove('pos-center', 'pos-right-behind', 'pos-left-behind', 'pos-far-behind', 'active');
      const diff = (idx - this.currentProjIndex + total) % total;
      if (diff === 0) {
        item.classList.add('pos-center', 'active');
        item.setAttribute('aria-selected', 'true');
      } else if (diff === 1) {
        item.classList.add('pos-right-behind');
        item.setAttribute('aria-selected', 'false');
      } else if (diff === total - 1) {
        item.classList.add('pos-left-behind');
        item.setAttribute('aria-selected', 'false');
      } else {
        item.classList.add('pos-far-behind');
        item.setAttribute('aria-selected', 'false');
      }
    });
  }

  openProjectDetail(index = this.currentProjIndex) {
    this.isDetailOpen = true;
    this.switchProject(index, true);

    const selView = document.getElementById('projSelectionView');
    const detView = document.getElementById('projDetailView');
    if (!selView || !detView) return;

    selView.style.opacity = '0';
    selView.style.transform = 'scale(0.96)';
    selView.style.transition = 'opacity 0.28s ease, transform 0.28s ease';

    setTimeout(() => {
      selView.style.display = 'none';

      detView.style.display = 'flex';
      detView.style.opacity = '0';
      detView.style.transform = 'translateY(16px)';
      detView.style.transition = 'opacity 0.32s ease, transform 0.32s ease';

      this.updateMobileLayout();

      void detView.offsetWidth;

      detView.style.opacity = '1';
      detView.style.transform = 'translateY(0)';

      this.updateTransform();
      this.spinVelocity = 0.35;
    }, 240);
  }

  closeProjectDetail() {
    this.isDetailOpen = false;
    this.closePhotoModal();
    const selView = document.getElementById('projSelectionView');
    const detView = document.getElementById('projDetailView');
    if (!selView || !detView) return;

    detView.style.opacity = '0';
    detView.style.transform = 'translateY(16px)';
    detView.style.transition = 'opacity 0.24s ease, transform 0.24s ease';

    setTimeout(() => {
      detView.style.display = 'none';

      selView.style.display = 'flex';
      selView.style.opacity = '0';
      selView.style.transform = 'scale(0.96)';
      selView.style.transition = 'opacity 0.28s ease, transform 0.28s ease';

      void selView.offsetWidth;

      selView.style.opacity = '1';
      selView.style.transform = 'scale(1)';

      this.updateSelectorPositions();
    }, 220);
  }

  openPhotoModal(photoIdx) {
    const project = this.projectsData[this.currentProjIndex];
    if (!project || !project.photos || project.photos.length === 0) return;

    this.currentPhotoIndex = Math.max(0, Math.min(photoIdx, project.photos.length - 1));
    this.isPhotoModalOpen = true;

    const modal = document.getElementById('projPhotoModal');
    if (modal) {
      if (modal.parentElement !== document.body) {
        document.body.appendChild(modal);
      }
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
    }
    document.body.style.overflow = 'hidden';
    document.body.classList.add('has-photo-modal-open');

    this.renderModalPhoto();
  }

  closePhotoModal() {
    this.isPhotoModalOpen = false;
    const modal = document.getElementById('projPhotoModal');
    if (modal) {
      modal.style.display = 'none';
      modal.setAttribute('aria-hidden', 'true');
      const container = modal.querySelector('.proj-modal-container');
      if (container) {
        container.style.transform = '';
        container.style.opacity = '';
      }
    }
    const slide = document.getElementById('projModalSlide');
    if (slide) {
      slide.style.transform = '';
      slide.style.opacity = '';
      slide.scrollTop = 0;
      slide.scrollLeft = 0;
    }
    document.body.style.overflow = '';
    document.body.classList.remove('has-photo-modal-open');
  }

  nextPhoto() {
    const project = this.projectsData[this.currentProjIndex];
    if (!project || !project.photos || project.photos.length === 0) return;
    this.currentPhotoIndex = (this.currentPhotoIndex + 1) % project.photos.length;
    this.renderModalPhoto('next');
  }

  prevPhoto() {
    const project = this.projectsData[this.currentProjIndex];
    if (!project || !project.photos || project.photos.length === 0) return;
    this.currentPhotoIndex = (this.currentPhotoIndex - 1 + project.photos.length) % project.photos.length;
    this.renderModalPhoto('prev');
  }

  renderModalPhoto(direction = '') {
    const project = this.projectsData[this.currentProjIndex];
    if (!project || !project.photos || project.photos.length === 0) return;

    const photo = project.photos[this.currentPhotoIndex];
    if (!photo) return;

    const titleEl = document.getElementById('projModalTitle');
    const projNameEl = document.getElementById('projModalProjName');
    const counterEl = document.getElementById('projModalCounter');
    const slideEl = document.getElementById('projModalSlide');

    if (titleEl) titleEl.textContent = photo.title;
    if (projNameEl) projNameEl.textContent = project.title;
    if (counterEl) counterEl.textContent = `${this.currentPhotoIndex + 1} / ${project.photos.length}`;

    if (slideEl) {
      slideEl.style.transition = 'none';
      if (direction === 'next') {
        slideEl.style.transform = 'translateX(28px)';
        slideEl.style.opacity = '0.35';
      } else if (direction === 'prev') {
        slideEl.style.transform = 'translateX(-28px)';
        slideEl.style.opacity = '0.35';
      }

      if (photo.image || photo.src) {
        slideEl.innerHTML = `
          <div class="proj-modal-slide-inner" id="projModalSlideInner">
            <img src="${photo.image || photo.src}" alt="${photo.title}" class="proj-modal-img" loading="eager" />
          </div>
        `;
      } else {
        slideEl.innerHTML = `
          <div class="proj-modal-slide-inner" id="projModalSlideInner">
            <div class="proj-modal-mockup" style="background: radial-gradient(circle at 30% 30%, ${photo.color || '#3b82f6'}dd, #0a0a0c)">
              <div class="proj-modal-mockup-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.95)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
              </div>
              <span class="proj-modal-mockup-tag">${photo.title}</span>
              <span class="proj-modal-mockup-hint">Pratinjau Antarmuka & Tangkapan Layar Fitur</span>
            </div>
          </div>
        `;
      }

      // Reset scroll position to top
      slideEl.scrollTop = 0;
      slideEl.scrollLeft = 0;

      requestAnimationFrame(() => {
        slideEl.style.transition = 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';
        slideEl.style.transform = 'none';
        slideEl.style.opacity = '1';
      });
    }
  }

  switchProject(index, playSpin = true) {
    this.currentProjIndex = index;
    const project = this.projectsData[index];
    if (!project) return;

    // 1. Update 3D Model Texture, Geometry & Rim Color (thickness follows logo silhouette!)
    if (this.coin && this.projTextures[index]) {
      this.frontMat.map = this.projTextures[index];
      this.backMat.map = this.projTextures[index];

      if (this.logoGeometries[project.id]) {
        this.coin.geometry = this.logoGeometries[project.id];
      }

      this.rimMat.transparent = false;
      this.rimMat.opacity = 1;
      this.rimMat.visible = true;
      this.rimMat.color.set(project.rimColor);

      this.frontMat.needsUpdate = true;
      this.backMat.needsUpdate = true;
      this.rimMat.needsUpdate = true;

      if (playSpin) {
        this.coin.rotation.y = 0;
        this.spinVelocity = 0.28;
      }
    }

    // 2. Update 3D Turntable Carousel Positions
    this.updateSelectorPositions();

    // Update indicator
    const navInd = document.getElementById('projNavIndicator');
    if (navInd) {
      navInd.textContent = `${index + 1} / ${this.projectsData.length}`;
    }

    // 3. Smooth Fade Transition on Detail Card
    const card = document.getElementById('projDetailCard');
    if (card) card.classList.add('is-updating');

    setTimeout(() => {
      const titleEl = document.getElementById('projTitle');
      const subtitleEl = document.getElementById('projSubtitle');
      const descEl = document.getElementById('projDescText');
      const liveBtn = document.getElementById('projLiveBtn');
      const repoBtn = document.getElementById('projRepoBtn');
      const highlightsEl = document.getElementById('projHighlightsList');
      const photosGrid = document.getElementById('projPhotosGrid');
      const keychainsRack = document.getElementById('projKeychainsRack');
      const teamList = document.getElementById('projTeamList');

      if (titleEl) titleEl.textContent = project.title;
      if (subtitleEl) subtitleEl.textContent = project.subtitle;
      if (descEl) descEl.textContent = project.description;

      // Action Buttons: Github/Source on Left, Live Project on Right (Only shown if active)
      if (liveBtn) {
        if (project.liveUrl && project.liveUrl !== '#' && project.liveUrl !== '') {
          liveBtn.href = project.liveUrl;
          liveBtn.style.display = 'inline-flex';
        } else {
          liveBtn.removeAttribute('href');
          liveBtn.style.display = 'none';
        }
      }
      if (repoBtn) {
        if (project.repoUrl && project.repoUrl !== '') {
          repoBtn.href = project.repoUrl;
          repoBtn.style.display = 'inline-flex';
        } else {
          repoBtn.style.display = 'none';
        }
      }

      // Highlights
      if (highlightsEl) {
        highlightsEl.innerHTML = project.highlights.map(h => `<li>${h}</li>`).join('');
      }

      // Reset scroll position on unified scroll containers
      const descScroll = document.getElementById('projDescScroll');
      if (descScroll) descScroll.scrollTop = 0;
      const techScroll = document.getElementById('projTechScroll');
      if (techScroll) techScroll.scrollTop = 0;

      // Reset photo modal on project change
      this.closePhotoModal();

      // Photos / Gallery Mockups (Clean, Clickable cards to open lightbox modal)
      if (photosGrid) {
        photosGrid.innerHTML = project.photos.map((photo, pIdx) => `
          <div class="proj-photo-card" role="button" tabindex="0" data-photo-index="${pIdx}" aria-label="Lihat gambar ${photo.title}">
            <div class="proj-photo-preview">
              ${photo.image ? `
                <img src="${photo.image}" alt="${photo.title}" class="proj-photo-thumb" loading="lazy" />
              ` : `
                <div class="proj-photo-placeholder" style="background: linear-gradient(135deg, ${photo.color || '#3b82f6'}, #111113)">
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
              `}
            </div>
            <div class="proj-photo-info">
              <span class="proj-photo-title">${photo.title}</span>
            </div>
          </div>
        `).join('');

        const cards = photosGrid.querySelectorAll('.proj-photo-card');
        cards.forEach(card => {
          card.addEventListener('click', () => {
            const idx = parseInt(card.dataset.photoIndex, 10);
            this.openPhotoModal(idx);
          });
          card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const idx = parseInt(card.dataset.photoIndex, 10);
              this.openPhotoModal(idx);
            }
          });
        });
      }

      // Primary Tech Stack Hanging Keychains (Cloned from marquee SVGs)
      if (keychainsRack) {
        keychainsRack.innerHTML = '';
        project.techStack.forEach(tech => {
          const original = document.querySelector(`.marquee-track .keychain-item[data-tech="${tech}"]`);
          if (original) {
            const clone = original.cloneNode(true);
            clone.classList.remove('is-swinging');
            keychainsRack.appendChild(clone);
          }
        });
      }

      // Auxiliary / Other Technologies (Badges saja, berlaku seterusnya)
      const otherTechSec = document.getElementById('projOtherTechSection');
      const otherTechList = document.getElementById('projOtherTechList');
      if (otherTechSec && otherTechList) {
        if (project.otherTech && project.otherTech.length > 0) {
          otherTechSec.style.display = 'flex';
          otherTechList.innerHTML = project.otherTech.map(techName => `
            <span class="proj-tech-badge">${techName}</span>
          `).join('');
        } else {
          otherTechSec.style.display = 'none';
        }
      }

      // Team Members
      if (teamList) {
        teamList.innerHTML = project.team.map(member => `
          <div class="proj-team-card">
            <div class="proj-team-avatar">
              ${member.name.split(' ').map(n => n[0]).slice(0, 2).join('')}
            </div>
            <div class="proj-team-info">
              <span class="proj-team-name">${member.name}</span>
              <span class="proj-team-role">${member.role}</span>
            </div>
          </div>
        `).join('');
      }

      if (card) card.classList.remove('is-updating');
    }, 180);
  }

  switchProjectTab(tabName) {
    const tabDesc = document.getElementById('projTabDesc');
    const tabPhotos = document.getElementById('projTabPhotos');
    const tabTech = document.getElementById('projTabTech');

    const panelDesc = document.getElementById('projPanelDesc');
    const panelPhotos = document.getElementById('projPanelPhotos');
    const panelTech = document.getElementById('projPanelTech');

    // Close photo modal when switching tabs
    this.closePhotoModal();

    const tabs = [tabDesc, tabPhotos, tabTech];

    tabs.forEach(t => {
      if (!t) return;
      const isTarget = t.getAttribute('data-tab') === tabName;
      t.classList.toggle('active', isTarget);
      t.setAttribute('aria-selected', isTarget ? 'true' : 'false');
    });

    if (panelDesc) panelDesc.classList.toggle('active', tabName === 'desc');
    if (panelPhotos) panelPhotos.classList.toggle('active', tabName === 'photos');
    if (panelTech) panelTech.classList.toggle('active', tabName === 'tech');

    if (tabName === 'desc') {
      const descScroll = document.getElementById('projDescScroll');
      if (descScroll) descScroll.scrollTop = 0;
    }
    if (tabName === 'tech') {
      const techScroll = document.getElementById('projTechScroll');
      if (techScroll) techScroll.scrollTop = 0;
    }
  }

  initEventListeners() {
    // 3D Selector Prev / Next Arrows
    const prevBtn = document.getElementById('projPrevBtn');
    const nextBtn = document.getElementById('projNextBtn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const nextIdx = (this.currentProjIndex - 1 + this.projectsData.length) % this.projectsData.length;
        this.switchProject(nextIdx, true);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const nextIdx = (this.currentProjIndex + 1) % this.projectsData.length;
        this.switchProject(nextIdx, true);
      });
    }

    // Sub-tabs Click Listeners
    const tabDesc = document.getElementById('projTabDesc');
    const tabPhotos = document.getElementById('projTabPhotos');
    const tabTech = document.getElementById('projTabTech');

    if (tabDesc) tabDesc.addEventListener('click', () => this.switchProjectTab('desc'));
    if (tabPhotos) tabPhotos.addEventListener('click', () => this.switchProjectTab('photos'));
    if (tabTech) tabTech.addEventListener('click', () => this.switchProjectTab('tech'));

    // Back button in Detail View
    const backBtn = document.getElementById('projBackBtn');
    if (backBtn) {
      backBtn.addEventListener('click', () => this.closeProjectDetail());
    }

    // Detail View Prev & Next Switcher
    const detPrev = document.getElementById('projDetailPrevBtn');
    const detNext = document.getElementById('projDetailNextBtn');

    if (detPrev) {
      detPrev.addEventListener('click', () => {
        const nextIdx = (this.currentProjIndex - 1 + this.projectsData.length) % this.projectsData.length;
        this.switchProject(nextIdx, true);
      });
    }

    if (detNext) {
      detNext.addEventListener('click', () => {
        const nextIdx = (this.currentProjIndex + 1) % this.projectsData.length;
        this.switchProject(nextIdx, true);
      });
    }

    // Lightbox Photo Modal Controls
    const photoModal = document.getElementById('projPhotoModal');
    const modalClose = document.getElementById('projModalCloseBtn');
    const modalBottomClose = document.getElementById('projModalBottomCloseBtn');
    const modalBackdrop = document.getElementById('projModalBackdrop');
    const modalPrev = document.getElementById('projModalPrevBtn');
    const modalNext = document.getElementById('projModalNextBtn');

    const handleModalClose = (e) => {
      if (e) {
        e.preventDefault();
        e.stopPropagation();
      }
      this.closePhotoModal();
    };

    if (modalClose) {
      modalClose.addEventListener('click', handleModalClose);
      modalClose.addEventListener('touchend', handleModalClose);
    }
    if (modalBottomClose) {
      modalBottomClose.addEventListener('click', handleModalClose);
      modalBottomClose.addEventListener('touchend', handleModalClose);
    }
    if (modalBackdrop) {
      modalBackdrop.addEventListener('click', handleModalClose);
      modalBackdrop.addEventListener('touchend', handleModalClose);
    }
    if (photoModal) {
      photoModal.addEventListener('click', (e) => {
        if (e.target === photoModal || e.target === modalBackdrop) {
          handleModalClose(e);
        }
      });
      const modalContainer = photoModal.querySelector('.proj-modal-container');
      if (modalContainer) {
        modalContainer.addEventListener('click', (e) => {
          e.stopPropagation();
        });
      }
    }
    if (modalPrev) {
      modalPrev.addEventListener('click', () => this.prevPhoto());
    }
    if (modalNext) {
      modalNext.addEventListener('click', () => this.nextPhoto());
    }

    // Modal Header Pull-Down-to-Dismiss (Natural Sheet Gesture)
    const modalHeader = document.getElementById('projModalHeader');
    const modalContainer = photoModal ? photoModal.querySelector('.proj-modal-container') : null;

    if (modalHeader && modalContainer) {
      let headerStartY = 0;
      let headerDy = 0;
      let isHeaderDragging = false;

      const onHeaderStart = (clientY) => {
        if (!this.isPhotoModalOpen) return;
        isHeaderDragging = true;
        headerStartY = clientY;
        headerDy = 0;
        modalContainer.style.transition = 'none';
      };

      const onHeaderMove = (clientY) => {
        if (!isHeaderDragging) return;
        headerDy = clientY - headerStartY;
        if (headerDy > 0) {
          modalContainer.style.transform = `translateY(${headerDy * 0.8}px)`;
          modalContainer.style.opacity = `${Math.max(0.35, 1 - headerDy / 350)}`;
        }
      };

      const onHeaderEnd = () => {
        if (!isHeaderDragging) return;
        isHeaderDragging = false;
        modalContainer.style.transition = 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';
        if (headerDy > 75) {
          this.closePhotoModal();
        } else {
          modalContainer.style.transform = '';
          modalContainer.style.opacity = '';
        }
      };

      modalHeader.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) onHeaderStart(e.touches[0].clientY);
      }, { passive: true });

      modalHeader.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) onHeaderMove(e.touches[0].clientY);
      }, { passive: true });

      modalHeader.addEventListener('touchend', onHeaderEnd, { passive: true });
      modalHeader.addEventListener('touchcancel', onHeaderEnd, { passive: true });
    }

    // Touch Horizontal Swipe for Photo Navigation (allows natural vertical image scroll!)
    const modalViewport = document.getElementById('projModalViewport');
    const modalSlide = document.getElementById('projModalSlide');

    if (modalViewport && modalSlide) {
      let isHorizontalSwiping = false;
      let startX = 0;
      let startY = 0;
      let currentDx = 0;
      let gestureDetermined = false;

      modalViewport.addEventListener('touchstart', (e) => {
        if (!this.isPhotoModalOpen || e.touches.length !== 1) return;
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        currentDx = 0;
        isHorizontalSwiping = false;
        gestureDetermined = false;
      }, { passive: true });

      modalViewport.addEventListener('touchmove', (e) => {
        if (!this.isPhotoModalOpen || e.touches.length !== 1) return;
        const curX = e.touches[0].clientX;
        const curY = e.touches[0].clientY;
        const dx = curX - startX;
        const dy = curY - startY;

        if (!gestureDetermined) {
          if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
            gestureDetermined = true;
            // Only engage horizontal carousel swipe if movement is clearly horizontal
            if (Math.abs(dx) > Math.abs(dy) * 1.5) {
              isHorizontalSwiping = true;
              modalSlide.style.transition = 'none';
            } else {
              // Vertical movement: user is scrolling the screenshot! Leave it to native touch scrolling.
              isHorizontalSwiping = false;
            }
          }
        }

        if (isHorizontalSwiping) {
          currentDx = dx;
          modalSlide.style.transform = `translateX(${currentDx * 0.55}px)`;
        }
      }, { passive: true });

      const onSwipeEnd = () => {
        if (isHorizontalSwiping) {
          isHorizontalSwiping = false;
          modalSlide.style.transition = 'transform 0.24s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease';

          if (currentDx < -45) {
            this.nextPhoto();
          } else if (currentDx > 45) {
            this.prevPhoto();
          } else {
            modalSlide.style.transform = 'none';
          }
        }
        gestureDetermined = false;
      };

      modalViewport.addEventListener('touchend', onSwipeEnd, { passive: true });
      modalViewport.addEventListener('touchcancel', onSwipeEnd, { passive: true });
    }

    // Keyboard navigation (Escape, Left Arrow, Right Arrow)
    window.addEventListener('keydown', (e) => {
      const detView = document.getElementById('projDetailView');
      const isDetVisible = detView && detView.style.display !== 'none';

      if (this.isPhotoModalOpen) {
        if (e.key === 'Escape') {
          e.preventDefault();
          this.closePhotoModal();
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this.prevPhoto();
          return;
        }
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this.nextPhoto();
          return;
        }
      } else if (e.key === 'Escape') {
        if (isDetVisible) {
          this.closeProjectDetail();
        }
      }
    });

    // Touch Swipe & Mouse Drag on 3D Selector Carousel
    const selectorWrapper = document.querySelector('.project-selector-wrapper');
    const selectorTrack = document.getElementById('projectSelectorTrack');
    if (selectorWrapper && selectorTrack) {
      let startX = 0;
      let startY = 0;
      let currentDx = 0;
      let isTracking = false;
      let isHorizontalSwipe = false;
      let rafId = null;
      this.suppressSelectorClick = false;

      const updateDragVisual = () => {
        if (!isHorizontalSwipe) return;
        const dragShift = currentDx * 0.42;
        const dragTilt = currentDx * 0.08;
        selectorTrack.style.transition = 'none';
        selectorTrack.style.transform = `translateX(${dragShift}px) rotateY(${dragTilt}deg)`;
        rafId = null;
      };

      const onStart = (clientX, clientY) => {
        const selView = document.getElementById('projSelectionView');
        if (selView && (selView.style.display === 'none' || getComputedStyle(selView).display === 'none')) return;

        startX = clientX;
        startY = clientY;
        currentDx = 0;
        isTracking = true;
        isHorizontalSwipe = false;
      };

      const onMove = (clientX, clientY) => {
        if (!isTracking) return;

        const dx = clientX - startX;
        const dy = clientY - startY;

        if (!isHorizontalSwipe) {
          if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
            isTracking = false;
            return;
          }
          if (Math.abs(dx) > 8) {
            isHorizontalSwipe = true;
            selectorWrapper.classList.add('is-dragging');
          }
        }

        if (isHorizontalSwipe) {
          currentDx = dx;
          if (!rafId) {
            rafId = requestAnimationFrame(updateDragVisual);
          }
        }
      };

      const onEnd = () => {
        if (!isTracking) return;
        isTracking = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        selectorWrapper.classList.remove('is-dragging');

        if (isHorizontalSwipe) {
          selectorTrack.style.transition = 'transform 0.38s cubic-bezier(0.2, 0.9, 0.3, 1)';
          selectorTrack.style.transform = '';

          if (Math.abs(currentDx) > 32) {
            this.suppressSelectorClick = true;
            setTimeout(() => { this.suppressSelectorClick = false; }, 200);

            if (currentDx < 0) {
              const nextIdx = (this.currentProjIndex + 1) % this.projectsData.length;
              this.switchProject(nextIdx, true);
            } else {
              const nextIdx = (this.currentProjIndex - 1 + this.projectsData.length) % this.projectsData.length;
              this.switchProject(nextIdx, true);
            }
          } else {
            this.suppressSelectorClick = true;
            setTimeout(() => { this.suppressSelectorClick = false; }, 100);
          }
        } else {
          selectorTrack.style.transform = '';
        }
      };

      // Touch events (mobile & tablet)
      selectorWrapper.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) onStart(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      selectorWrapper.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      selectorWrapper.addEventListener('touchend', () => onEnd(), { passive: true });
      selectorWrapper.addEventListener('touchcancel', () => onEnd(), { passive: true });

      // Mouse drag events (desktop)
      selectorWrapper.addEventListener('mousedown', (e) => {
        if (e.target && e.target.closest && e.target.closest('.proj-nav-btn')) return;
        onStart(e.clientX, e.clientY);
      });

      window.addEventListener('mousemove', (e) => {
        if (isTracking) onMove(e.clientX, e.clientY);
      });

      window.addEventListener('mouseup', () => {
        if (isTracking) onEnd();
      });
    }

    // Touch Swipe on Detail Card Body to switch tabs
    const cardBody = document.getElementById('projCardBody');
    if (cardBody) {
      let touchStartX = 0;
      let touchStartY = 0;
      let isHorizontalSwipe = false;
      const tabOrder = ['desc', 'photos', 'tech'];

      cardBody.addEventListener('touchstart', (e) => {
        if (e.touches.length > 0) {
          // If touching inside keychains rack or photo viewer, do not trigger tab swipe
          if (e.target && e.target.closest && (e.target.closest('.proj-keychains-rack') || e.target.closest('.proj-photo-viewer'))) {
            isHorizontalSwipe = false;
            return;
          }
          touchStartX = e.touches[0].clientX;
          touchStartY = e.touches[0].clientY;
          isHorizontalSwipe = false;
        }
      }, { passive: true });

      cardBody.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
          if (e.target && e.target.closest && (e.target.closest('.proj-keychains-rack') || e.target.closest('.proj-photo-viewer'))) {
            return;
          }
          const dx = e.touches[0].clientX - touchStartX;
          const dy = e.touches[0].clientY - touchStartY;
          if (!isHorizontalSwipe && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) {
            isHorizontalSwipe = true;
          }
        }
      }, { passive: true });

      cardBody.addEventListener('touchend', (e) => {
        if (isHorizontalSwipe && e.changedTouches.length > 0) {
          const dx = e.changedTouches[0].clientX - touchStartX;
          const currentTabEl = document.querySelector('.proj-tab-btn.active');
          const currentTab = currentTabEl ? currentTabEl.getAttribute('data-tab') : 'desc';
          const curIdx = tabOrder.indexOf(currentTab);

          if (dx < -35 && curIdx < tabOrder.length - 1) {
            this.switchProjectTab(tabOrder[curIdx + 1]);
          } else if (dx > 35 && curIdx > 0) {
            this.switchProjectTab(tabOrder[curIdx - 1]);
          }
        }
      }, { passive: true });
    }

    // Window resize handler to maintain mobile / desktop layout
    window.addEventListener('resize', () => {
      this.updateMobileLayout();
      this.updateTransform();
    });
  }

  resize() {
    this.updateMobileLayout();
    this.updateTransform();
  }

  render(delta, time, isVisible = true) {
    if (!this.isDetailOpen) return;
    if (isVisible && this.scene && this.camera && this.renderer && this.coin) {
      if (!this.isDragging) {
        this.coin.rotation.y += 0.012 + this.spinVelocity;
        this.spinVelocity *= 0.92;
        this.coin.position.y = Math.sin(time * 0.0022) * 0.08;
      }
      this.renderer.render(this.scene, this.camera);
    }
  }
}
