/**
 * ==========================================================================
 * 🥈 DETEKTIF ALGORITMA - APP COORDINATOR MODULE (Main Entry Coordinator)
 * ==========================================================================
 */

// ==========================================================================
// 🎵 BACKGROUND MUSIC MANAGER - HANYA LAGU LATAR BELAKANG
// ==========================================================================

window.BackgroundMusicManager = {
  audio: null,
  src: 'assets/sounds/background.mp3',

  init() {
    if (this.audio) return;

    this.audio = new Audio(this.src);
    this.audio.loop = true;
    this.audio.volume = 0.35;
    this.audio.preload = 'auto';

    const startMusic = () => {
      if (this.isOn()) {
        this.play();
      }

      document.removeEventListener('click', startMusic);
      document.removeEventListener('keydown', startMusic);
      document.removeEventListener('touchstart', startMusic);
    };

    document.addEventListener('click', startMusic);
    document.addEventListener('keydown', startMusic);
    document.addEventListener('touchstart', startMusic);
  },

  isOn() {
    return localStorage.getItem('bgMusicOn') !== 'false';
  },

  play() {
    if (!this.audio) this.init();
    if (!this.isOn()) return;

    this.audio.play().catch(() => {
      // Browser biasanya menunggu klik pertama dari pengguna.
    });
  },

  pause() {
    if (!this.audio) return;
    this.audio.pause();
  },

  toggle() {
    const newValue = !this.isOn();

    localStorage.setItem('bgMusicOn', newValue ? 'true' : 'false');

    if (newValue) {
      this.play();
    } else {
      this.pause();
    }

    this.updateButton();

    window.showCustomModal(
      '🎵 Pengaturan Musik',
      newValue ? 'Lagu latar belakang berhasil dinyalakan!' : 'Lagu latar belakang berhasil dibisukan!'
    );
  },

  updateButton() {
    const label = document.getElementById('label-bg-music');
    const btn = document.getElementById('btn-bg-music');

    if (label) {
      label.innerHTML = this.isOn()
        ? '🎵 Lagu Latar Belakang'
        : '🔇 Lagu Latar Belakang Dibisukan';
    }

    if (btn) {
      btn.innerText = this.isOn() ? 'Bisukan Musik' : 'Nyalakan Musik';
    }
  }
};

// ==========================================================================
// 🌐 GLOBAL HELPERS & REVISI FINAL MANDATES (Logout, Reset, Modal Popup)
// ==========================================================================

window.showCustomModal = function(title, message, btnText = "Oke", onClose = null) {
  const existing = document.getElementById('custom-popup-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.className = 'overlay-screen';
  modal.id = 'custom-popup-modal';
  modal.style.zIndex = '9999999';

  modal.innerHTML = `
    <div class="modal-box" style="max-width: 440px; padding: 28px; text-align: center; border: 3px solid #3B82F6;">
      <h3 style="font-size: 20px; font-weight: 900; color: #1E3A8A; margin-bottom: 12px;">${title}</h3>
      <p style="font-size: 15px; font-weight: 700; color: #334155; line-height: 1.6; margin-bottom: 24px;">
        ${message}
      </p>
      <button class="btn-primary" id="btn-custom-popup-ok" style="width: 100%; font-size: 16px; padding: 14px; cursor: pointer; pointer-events: auto;">
        ${btnText}
      </button>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById('btn-custom-popup-ok')?.addEventListener('click', () => {
    modal.remove();
    if (typeof onClose === 'function') onClose();
  });
};

window.showConfirmationModal = function(title, message, confirmText, cancelText, onConfirm) {
  const existing = document.getElementById('custom-confirm-modal');
  if (existing) existing.remove();

  const modal = document.createElement('div');
  modal.className = 'overlay-screen';
  modal.id = 'custom-confirm-modal';
  modal.style.zIndex = '9999999';

  modal.innerHTML = `
    <div class="modal-box" style="max-width: 480px; padding: 32px; text-align: center; border: 3px solid #3B82F6;">
       <div style="font-size: 56px; margin-bottom: 12px;" class="animate-bounce">⚠️</div>
       <h3 style="font-size: 22px; font-weight: 900; color: #1E3A8A; margin-bottom: 12px;">${title}</h3>
       <p style="font-size: 16px; font-weight: 700; color: #334155; line-height: 1.6; margin-bottom: 28px;">
         ${message}
       </p>
       <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
         <button class="btn-danger" id="btn-modal-confirm" style="flex: 1; min-width: 140px; font-size: 16px; padding: 14px; cursor: pointer; pointer-events: auto;">
           ${confirmText}
         </button>
         <button class="btn-secondary" id="btn-modal-cancel" style="flex: 1; min-width: 140px; font-size: 16px; padding: 14px; cursor: pointer; pointer-events: auto;">
           ${cancelText}
         </button>
       </div>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById('btn-modal-confirm')?.addEventListener('click', () => {
    modal.remove();
    if (typeof onConfirm === 'function') onConfirm();
  });

  document.getElementById('btn-modal-cancel')?.addEventListener('click', () => {
    modal.remove();
  });
};

window.showPage = function(pageId) {
  if (pageId === "identityPage" || pageId === "identitas" || pageId === "identity") {
    document.querySelectorAll('.overlay-screen').forEach(el => el.remove());
    document.getElementById('mission-win-modal')?.remove();
    document.getElementById('mission-gameover-modal')?.remove();

    if (typeof NavigationManager !== 'undefined' && NavigationManager.switchTab) {
      NavigationManager.switchTab('beranda');
    }

    if (typeof AppCoordinator !== 'undefined') {
      AppCoordinator.showIdentityModal();
    }
  } else if (typeof NavigationManager !== 'undefined' && NavigationManager.switchTab) {
    NavigationManager.switchTab(pageId);

    if (pageId === 'pengaturan') {
      setTimeout(() => {
        if (window.BackgroundMusicManager) {
          window.BackgroundMusicManager.updateButton();
        }
      }, 80);
    }
  }
};

window.logoutPeserta = function() {
  window.showConfirmationModal(
    "🚪 Konfirmasi Logout",
    "Apakah kamu yakin ingin logout?",
    "Ya, Logout",
    "Batal",
    () => {
      sessionStorage.clear();

      const tempKeys = [
        "skorSementara", "nyawaAktif", "levelAktif", "rondeAktif", "jawabanAktif",
        "posisiGame", "dashboardMissionIdx", "dashboardMissionSeq", "algoNyawa"
      ];

      tempKeys.forEach(k => {
        localStorage.removeItem(k);
        if (typeof StorageManager !== 'undefined' && StorageManager.STORAGE_PREFIX) {
          localStorage.removeItem(StorageManager.STORAGE_PREFIX + k);
        }
      });

      const identityKeys = ["namaPeserta", "kelasPeserta", "avatarPeserta"];

      identityKeys.forEach(k => {
        localStorage.removeItem(k);
        if (typeof StorageManager !== 'undefined' && StorageManager.STORAGE_PREFIX) {
          localStorage.removeItem(StorageManager.STORAGE_PREFIX + k);
        }
      });

      window.showPage("identityPage");
    }
  );
};

window.resetDataPeserta = function() {
  window.showConfirmationModal(
    "🗑️ Reset Data",
    "Apakah kamu yakin ingin menghapus seluruh data dan progres peserta didik?",
    "Ya, Reset Data",
    "Batal",
    () => {
      localStorage.clear();
      sessionStorage.clear();

      const wajibKeys = [
        "namaPeserta", "kelasPeserta", "avatarPeserta", "materiSelesai", "gameSelesai",
        "latihanSelesai", "badgePeserta", "nilaiPeserta", "progressBelajar", "skorSementara",
        "totalSkor", "nyawaAktif", "levelAktif", "rondeAktif", "jawabanAktif",
        "statusGame1", "statusGame2", "statusGame3", "statusGame4", "statusGame5",
        "statusMateri1", "statusMateri2", "statusMateri3", "hasilLatihan", "sertifikatPeserta",
        "algoXP", "algoBintang", "algoNyawa", "dashboardMissionIdx", "dashboardMissionSeq",
        "latihanSkor", "refleksiData", "darkMode", "muteAudio", "bgMusicOn"
      ];

      wajibKeys.forEach(k => {
        localStorage.removeItem(k);
        if (typeof StorageManager !== 'undefined' && StorageManager.STORAGE_PREFIX) {
          localStorage.removeItem(StorageManager.STORAGE_PREFIX + k);
        }
      });

      if (window.BackgroundMusicManager) {
        window.BackgroundMusicManager.pause();
      }

      window.showPage("identityPage");
    }
  );
};

class AppCoordinator {
  static init() {
    ThemeManager.init();

    if (window.BackgroundMusicManager) {
      window.BackgroundMusicManager.init();
    }

    this.renderBaseDOMStructure();
    this.showSplashScreen();
    this.setupGlobalEvents();
  }

  static renderBaseDOMStructure() {
    const root = document.getElementById('root');
    if (!root) return;

    root.innerHTML = `
      <div id="app-container">
        <!-- Sidebar Desktop Navigation -->
        <aside class="sidebar" id="desktop-sidebar">
          <div class="sidebar-header">
            <div class="logo-icon-box">🕵️‍♂️</div>
            <h1 class="app-title">DETEKTIF<br/><span>ALGORITMA</span></h1>
          </div>

          <nav class="nav-list">
            <a class="nav-item active" data-tab="beranda" onclick="NavigationManager.switchTab('beranda')">
              <span class="nav-icon">🏠</span> <span>Beranda</span>
            </a>

            <a class="nav-item" data-tab="materi" onclick="NavigationManager.switchTab('materi')">
              <span class="nav-icon">📚</span> <span>Dashboard Materi</span>
            </a>

            <a class="nav-item" data-tab="game" onclick="NavigationManager.switchTab('game')">
              <span class="nav-icon">🎮</span> <span>Dashboard Game</span>
            </a>

            <a class="nav-item" data-tab="latihan" onclick="NavigationManager.switchTab('latihan')">
              <span class="nav-icon">📝</span> <span>Dashboard Latihan</span>
            </a>

            <div style="height:1px; background:#E2E8F0; margin: 4px 0;"></div>

            <a class="nav-item" data-tab="refleksi" onclick="NavigationManager.switchTab('refleksi')">
              <span class="nav-icon">🌟</span> <span>Refleksi Belajar</span>
            </a>

            <a class="nav-item" data-tab="koleksi-badge" onclick="NavigationManager.switchTab('koleksi-badge')">
              <span class="nav-icon">🏅</span> <span>Koleksi Badge</span>
            </a>

            <a class="nav-item" data-tab="sertifikat" onclick="NavigationManager.switchTab('sertifikat')">
              <span class="nav-icon">📜</span> <span>Sertifikat Digital</span>
            </a>

            <div style="height:1px; background:#E2E8F0; margin: 4px 0;"></div>

            <a class="nav-item" data-tab="profil-penyusun" onclick="NavigationManager.switchTab('profil-penyusun')">
              <span class="nav-icon">👨‍💻</span> <span>Profil Penyusun</span>
            </a>

            <a class="nav-item" data-tab="referensi" onclick="NavigationManager.switchTab('referensi')">
              <span class="nav-icon">📖</span> <span>Referensi</span>
            </a>
          </nav>

          <div class="sidebar-footer" style="display: flex; flex-direction: column; gap: 8px;">
            <button
              class="btn-secondary"
              style="padding: 10px 14px; font-size: 13px; width: 100%; justify-content: space-between; cursor: pointer; pointer-events: auto;"
              onclick="NavigationManager.switchTab('pengaturan'); setTimeout(() => window.BackgroundMusicManager.updateButton(), 80);"
            >
              <span style="display:flex; align-items:center; gap:8px;">
                ⚙️ <span>Pengaturan</span>
              </span>
              <span>➔</span>
            </button>

            <button
              class="btn-secondary"
              style="padding: 10px 14px; font-size: 13px; width: 100%; justify-content: space-between; border: 1px solid #EF4444; color: #DC2626; background: #FEF2F2; cursor: pointer; pointer-events: auto;"
              onclick="window.logoutPeserta()"
              title="Keluar & Kembali ke Halaman Identitas Siswa"
            >
              <span style="display:flex; align-items:center; gap:8px;">
                🚪 <span>Logout</span>
              </span>
              <span>➔</span>
            </button>
          </div>
        </aside>

        <!-- Main Wrapper -->
        <main class="main-wrapper">
          <!-- Top Stats Bar -->
          <header class="top-header" id="top-profile-bar">
             <div class="profile-bar" id="header-user-box">
                <!-- Injected dynamic profile -->
             </div>
             
             <div class="stats-bar" style="display:flex; align-items:center; gap:12px; flex-wrap:wrap;">
                <div class="stat-pill">
                  <span style="color:#F59E0B;">⭐</span>
                  <span id="header-xp-val">100 XP</span>
                </div>

                <div class="hearts-container">
                  <span>❤️</span>
                  <div class="heart-bars" id="header-hearts-box">
                    <div class="heart-bar"></div>
                    <div class="heart-bar"></div>
                    <div class="heart-bar"></div>
                  </div>
                </div>

                <button
                  class="btn-secondary"
                  style="padding: 8px 14px; font-size: 13px; border-radius: 16px; border: 2px solid #EF4444; color: #DC2626; background: #FEF2F2; cursor: pointer; font-weight: 800; display: flex; align-items: center; gap: 6px; pointer-events: auto;"
                  onclick="window.logoutPeserta()"
                  title="Keluar & Kembali ke Halaman Identitas Siswa"
                >
                  <span>🚪</span> <span>Logout</span>
                </button>
             </div>
          </header>

          <!-- Content Views -->
          <div class="content-scroll">
             <div class="view-section active" id="view-beranda"></div>
             
             <div class="view-section" id="view-materi">
               <div id="materi-content-area"></div>
             </div>
             
             <div class="view-section" id="view-game"></div>
             <div class="view-section" id="view-latihan"></div>
             <div class="view-section" id="view-refleksi"></div>
             
             <div class="view-section" id="view-koleksi-badge">
               <div id="badge-content-area"></div>
             </div>
             
             <div class="view-section" id="view-sertifikat">
               <div id="certificate-content-area"></div>
             </div>

             <!-- Profil Penyusun -->
             <div class="view-section" id="view-profil-penyusun">
              <div style="background:#FFF; max-width: 700px; margin: 0 auto; padding: 40px; border-radius: 36px; box-shadow: 0 12px 30px rgba(0,0,0,0.06); text-align: center;">
                
                <div style="width: 100px; height: 100px; background: #FFEDD5; border-radius: 30px; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; border: 3px solid #FED7AA; overflow: hidden;">
                  <img src="assets/images/profil.jpeg" alt="Foto Profil" style="width: 100%; height: 100%; object-fit: cover; object-position: top;">
                </div>

                <h3 style="font-size: 26px; font-weight: 900; color: #1E3A8A;">
                  Profil Penyusun Aplikasi
                </h3>

                <p style="color: #F97316; font-weight: 800; font-size: 14px; margin-top: 4px;">
                  Media Pembelajaran Interaktif
                </p>
                
                <div style="margin: 28px 0; text-align: left; background: #F8FAFC; padding: 24px; border-radius: 24px; border: 1px solid #E2E8F0; display: flex; flex-direction: column; gap: 12px;">
                  <p><strong>Judul:</strong> DETEKTIF ALGORITMA: Temukan Kesalahan, Susun Solusi!</p>
                  <p><strong>Fase & Kelas:</strong> Fase A (Kelas 1–2 SD), Usia 6–8 Tahun</p>
                  <p><strong>Fokus Pembelajaran:</strong> Berpikir runtut melalui kegiatan sehari-hari.</p>
                  <p><strong>Materi Utama:</strong> Menyusun langkah sederhana dengan urutan yang benar.</p>
                  <p><strong>Media:</strong> Game pembelajaran interaktif berbasis web yang dapat digunakan secara offline.</p>
                </div>

                <button class="btn-primary" onclick="NavigationManager.switchTab('beranda')">
                  Kembali ke Beranda 🏠
                </button>
              </div>
            </div>

             <!-- Referensi -->
             <div class="view-section" id="view-referensi">
               <div style="background:#FFF; max-width: 700px; margin: 0 auto; padding: 40px; border-radius: 36px; box-shadow: 0 12px 30px rgba(0,0,0,0.06);">
                 <h3 style="font-size: 26px; font-weight: 900; color: #1E3A8A; margin-bottom: 20px; text-align: center;">
                   📚 Daftar Referensi Kurikulum
                 </h3>

                 <ol style="margin-left: 20px; color: #334155; font-size: 15px; line-height: 1.8; display: flex; flex-direction: column; gap: 12px;">
                   <li>Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi. (2024). <em>Capaian Pembelajaran Muatan Keterampilan Koding dan Kecerdasan Artifisial (KKA) SD Fase A</em>. Jakarta: Pusat Kurikulum dan Pembelajaran.</li>
                   <li>Wing, J. M. (2006). <em>Computational Thinking</em>. Communications of the ACM, 49(3), 33-35.</li>
                   <li>Bers, M. U. (2020). <em>Coding as a Playground: Programming and Computational Thinking in the Early Childhood Classroom</em>. Routledge.</li>
                 </ol>

                 <div style="text-align:center; margin-top:32px;">
                   <button class="btn-primary" onclick="NavigationManager.switchTab('beranda')">
                     Kembali ke Beranda 🏠
                   </button>
                 </div>
               </div>
             </div>

             <!-- Pengaturan -->
             <div class="view-section" id="view-pengaturan">
               <div style="background:#FFF; max-width: 600px; margin: 0 auto; padding: 40px; border-radius: 36px; box-shadow: 0 12px 30px rgba(0,0,0,0.06);">
                 <h3 style="font-size: 26px; font-weight: 900; color: #1E3A8A; margin-bottom: 24px; text-align: center;">
                   ⚙️ Pengaturan Aplikasi
                 </h3>
                 
                 <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 32px;">
                   <div class="drag-item" style="justify-content:space-between; cursor:default;">
                     <span>🌙 Mode Gelap (Dark Mode)</span>
                     <button class="btn-primary" style="padding: 8px 16px;" onclick="ThemeManager.toggleDarkMode()">
                       Ganti Mode
                     </button>
                   </div>

                   <div class="drag-item" style="justify-content:space-between; cursor:default;">
                     <span>🖥️ Layar Penuh (Fullscreen)</span>
                     <button class="btn-secondary" style="padding: 8px 16px;" onclick="ThemeManager.toggleFullscreen()">
                       Layar Penuh
                     </button>
                   </div>

                   <div class="drag-item" style="justify-content:space-between; cursor:default;">
                     <span id="label-bg-music">
                       ${window.BackgroundMusicManager && window.BackgroundMusicManager.isOn() ? '🎵 Lagu Latar Belakang' : '🔇 Lagu Latar Belakang Dibisukan'}
                     </span>

                     <button
                       id="btn-bg-music"
                       class="btn-secondary"
                       style="padding: 8px 16px; cursor:pointer; pointer-events:auto;"
                       onclick="window.BackgroundMusicManager.toggle()"
                     >
                       ${window.BackgroundMusicManager && window.BackgroundMusicManager.isOn() ? 'Bisukan Musik' : 'Nyalakan Musik'}
                     </button>
                   </div>

                   <div class="drag-item" style="justify-content:space-between; cursor:default;">
                     <span>🔇 Bisukan Suara Efek</span>
                     <button
                       class="btn-secondary"
                       style="padding: 8px 16px;"
                       onclick="let m = StorageManager.get('muteAudio', false); StorageManager.set('muteAudio', !m); window.showCustomModal('🔊 Pengaturan Audio', m ? 'Suara efek berhasil diaktifkan!' : 'Suara efek berhasil dibisukan!');"
                     >
                       Ubah Audio
                     </button>
                   </div>
                 </div>

                 <div style="background: #FFF5F5; border: 2px solid #FECACA; padding: 24px; border-radius: 24px; text-align: center;">
                    <h4 style="color:#991B1B; font-weight:900; margin-bottom:8px;">
                      ⚠️ Zona Bahaya Reset
                    </h4>

                    <p style="color:#7F1D1D; font-size:13px; margin-bottom:16px;">
                      Menghapus seluruh rekam jejak XP, Badge, dan Identitas Peserta dari perangkat ini.
                    </p>

                    <button class="btn-danger" style="width:100%; font-size:16px; cursor: pointer; pointer-events: auto;" onclick="window.resetDataPeserta()">
                       🔄 RESET DATA PESERTA DIDIK
                    </button>
                 </div>
               </div>
             </div>
          </div>
        </main>
      </div>
    `;
  }

  static showSplashScreen() {
    const splash = document.createElement('div');
    splash.className = 'overlay-screen';
    splash.id = 'splash-loading-screen';
    splash.style.zIndex = '999999';

    splash.innerHTML = `
      <div style="text-align: center; color: #FFF; animation: fadeIn 0.5s ease-out;">
         <div style="width: 130px; height: 130px; background: #FFF; border-radius: 40px; margin: 0 auto 24px; display: flex; align-items: center; justify-content: center; font-size: 72px; box-shadow: 0 20px 50px rgba(0,0,0,0.3);" class="animate-bounce">
           🕵️‍♂️
         </div>

         <h1 style="font-size: 42px; font-weight: 900; letter-spacing: -1px; text-shadow: 0 4px 12px rgba(0,0,0,0.2);">
           🥈 DETEKTIF ALGORITMA
         </h1>

         <p style="font-size: 20px; font-weight: 700; color: #FEF08A; margin: 12px 0 36px; letter-spacing: 0.5px;">
           "Temukan Kesalahan, Susun Solusi!"
         </p>
         
         <div style="width: 240px; height: 8px; background: rgba(255,255,255,0.25); border-radius: 999px; margin: 0 auto; overflow: hidden;">
            <div style="width: 100%; height: 100%; background: #FACC15; animation: spinSlow 2s linear infinite;"></div>
         </div>

         <p style="font-size: 13px; font-weight: 600; opacity: 0.8; margin-top: 16px;">
           Memuat Konten Edukasi Fase A...
         </p>
      </div>
    `;

    document.body.appendChild(splash);

    setTimeout(() => {
      splash.style.opacity = '0';

      setTimeout(() => {
        splash.remove();
        this.checkIdentityRequirement();
      }, 500);
    }, 2200);
  }

  static checkIdentityRequirement() {
    if (!StorageManager.hasParticipant()) {
      this.showIdentityModal();
    } else {
      this.updateHeaderDOM();
      NavigationManager.switchTab('beranda');
    }
  }

  static showIdentityModal() {
    const modal = document.createElement('div');
    modal.className = 'overlay-screen';
    modal.id = 'identity-input-modal';
    modal.style.zIndex = '99999';

    modal.innerHTML = `
      <div class="modal-box">
         <div style="font-size: 64px; margin-bottom: 8px;">📛</div>

         <h2 style="font-size: 24px; font-weight: 900; color: #1E3A8A;">
           Identitas Peserta Didik
         </h2>

         <p style="color: #64748B; font-size: 14px; margin-top: 4px;">
           Isi Nama Dan Kelasmu sebelum petualangan kita dimulai!
         </p>

         <div class="input-group">
            <label>📛 Nama Peserta / Detektif:</label>
            <input type="text" id="inputNamaPeserta" class="input-field" placeholder="Contoh: Budi Santoso" maxlength="25" />
         </div>

         <div class="input-group">
            <label>🏫 Pilih Kelas Kamu:</label>
            <div class="class-selector">
              <button class="class-btn selected" id="btnKelas1" onclick="AppCoordinator.selectClassBtn(1)">
                Kelas 1 SD
              </button>

              <button class="class-btn" id="btnKelas2" onclick="AppCoordinator.selectClassBtn(2)">
                Kelas 2 SD
              </button>
            </div>
         </div>

         <button class="btn-primary" style="width: 100%; font-size: 18px; padding: 18px; margin-top: 12px;" onclick="AppCoordinator.submitIdentity()">
            MULAI PETUALANGAN 🕵️‍♂️🚀
         </button>
      </div>
    `;

    document.body.appendChild(modal);

    setTimeout(() => {
      document.getElementById('inputNamaPeserta')?.focus();
    }, 100);
  }

  static selectedClassVal = 'Kelas 1';

  static selectClassBtn(num) {
    this.selectedClassVal = `Kelas ${num}`;

    const b1 = document.getElementById('btnKelas1');
    const b2 = document.getElementById('btnKelas2');

    if (num === 1) {
      b1?.classList.add('selected');
      b2?.classList.remove('selected');
    } else {
      b2?.classList.add('selected');
      b1?.classList.remove('selected');
    }

    ThemeManager.playSound('click');
  }

  static submitIdentity() {
    const el = document.getElementById('inputNamaPeserta');
    const nama = el?.value?.trim();

    if (!nama) {
      window.showCustomModal(
        '⚠️ Data Belum Lengkap',
        'Nama Peserta wajib diisi ya! Ayo ketik namamu dulu.',
        'Oke',
        () => el?.focus()
      );
      return;
    }

    const assignedAvatar = StorageManager.registerParticipant(nama, this.selectedClassVal);

    document.getElementById('identity-input-modal')?.remove();

    this.updateHeaderDOM();

    const popup = document.createElement('div');
    popup.className = 'overlay-screen';
    popup.style.zIndex = '999999';

    popup.innerHTML = `
      <div class="modal-box" style="border: 4px solid #3B82F6;">
        <div style="font-size: 80px;" class="animate-bounce">
          ${assignedAvatar.icon}
        </div>

        <h3 style="font-size: 24px; font-weight: 900; color: #1E3A8A; margin: 12px 0;">
          SISTEM MEMILIHKAN AVATAR!
        </h3>

        <p style="font-size: 16px; font-weight: 800; color: #0F172A; line-height: 1.5; margin-bottom: 24px;">
          "Halo <strong>${nama}</strong> (${this.selectedClassVal}), selamat datang di petualangan Detektif Algoritma bersama <strong>${assignedAvatar.name}</strong>!"
        </p>

        <button class="btn-primary" style="width:100%; font-size:18px;" onclick="this.closest('.overlay-screen').remove(); NavigationManager.switchTab('beranda');">
           MASUK KE BERANDA 🏠
        </button>
      </div>
    `;

    document.body.appendChild(popup);

    ThemeManager.playSound('win');
    ConfettiEngine.launch();
  }

  static updateHeaderDOM() {
    const p = StorageManager.getParticipant();
    const xp = StorageManager.get('algoXP', 100);
    const nyawa = StorageManager.getNyawa();

    const uBox = document.getElementById('header-user-box');

    if (uBox) {
      uBox.innerHTML = `
        <div class="avatar-badge">${p.avatar.icon}</div>

        <div class="profile-info">
          <h2>Halo, ${p.nama}!</h2>
          <p>${p.kelas} SD • ${p.avatar.name}</p>
        </div>
      `;
    }

    const xpVal = document.getElementById('header-xp-val');

    if (xpVal) {
      xpVal.innerText = `${xp} XP`;
    }

    const hBox = document.getElementById('header-hearts-box');

    if (hBox) {
      let bars = '';

      for (let i = 1; i <= 3; i++) {
        bars += `<div class="heart-bar ${i > nyawa ? 'lost' : ''}"></div>`;
      }

      hBox.innerHTML = bars;
    }
  }

  static setupGlobalEvents() {
    window.addEventListener('statsUpdated', () => {
      this.updateHeaderDOM();

      if (NavigationManager.currentTab === 'beranda') {
        NavigationManager.renderBeranda();
      }
    });
  }

  static resetParticipantData() {
    window.resetDataPeserta();
  }

  static logoutUser() {
    window.logoutPeserta();
  }
}

// Auto boot on window load
window.addEventListener('DOMContentLoaded', () => {
  AppCoordinator.init();
});