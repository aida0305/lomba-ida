/**
 * ==========================================================================
 * 🥈 DETEKTIF ALGORITMA - NAVIGATION & HUB MODULE
 * ==========================================================================
 */

class NavigationManager {
  static currentTab = 'beranda';

  static switchTab(tabId) {
    this.currentTab = tabId;

    // Update Sidebar Desktop items
    document.querySelectorAll('.nav-item').forEach(el => {
      if (el.dataset.tab === tabId) el.classList.add('active');
      else el.classList.remove('active');
    });

    // Update Bottom Footer Mobile items
    document.querySelectorAll('.footer-btn').forEach(el => {
      if (el.dataset.tab === tabId) {
        el.style.background = 'rgba(255,255,255,0.35)';
      } else {
        el.style.background = 'rgba(255,255,255,0.12)';
      }
    });

    // Toggle view sections
    document.querySelectorAll('.view-section').forEach(el => {
      if (el.id === `view-${tabId}`) el.classList.add('active');
      else el.classList.remove('active');
    });

    ThemeManager.playSound('click');

    if (tabId === 'beranda') {
      this.renderBeranda();
    } else if (tabId === 'materi') {
      MaterialManager.init();
    } else if (tabId === 'game') {
      GameMainManager.renderGameHub();
    } else if (tabId === 'latihan') {
      this.renderLatihanHub();
    } else if (tabId === 'koleksi-badge') {
      BadgeManager.renderBadgeView();
    } else if (tabId === 'sertifikat') {
      CertificateGenerator.renderCertificateView();
    } else if (tabId === 'refleksi') {
      this.renderRefleksiView();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  static renderBeranda() {
    const p = StorageManager.getParticipant();
    const xp = StorageManager.get('algoXP', 100);
    const nyawa = StorageManager.getNyawa();
    const bintang = StorageManager.get('algoBintang', 0);

    const materiDone = StorageManager.get('materiSelesai', false);
    const gameDone = StorageManager.get('gameSelesai', false);
    const latihanDone = StorageManager.get('latihanSelesai', false);

    const container = document.getElementById('view-beranda');
    if (!container) return;

    container.innerHTML = `
      <section class="hero-banner">
        <div style="z-index: 10;">
          <span class="hero-tag">Petualangan Fase A SD</span>
          <h3>Temukan Kesalahan,<br/>Susun Solusi!</h3>
          <p>
            Halo Detektif ${p.nama}! Mari belajar Pemanfaatan Algoritma Sederhana bersama ${p.avatar.name}.
          </p>
          <button class="hero-btn" onclick="NavigationManager.switchTab('materi')">
            MULAI BELAJAR 🚀
          </button>
        </div>

        <div style="
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 220px;
          height: 220px;
        ">
          <div 
            class="animate-pulse-slow"
            style="
              position: absolute;
              width: 100%;
              height: 100%;
              background: rgba(255,255,255,0.15);
              border-radius: 50%;
            ">
          </div>

          <div class="animate-float" style="font-size: 110px; z-index: 10;">
            ${p.avatar.icon}
          </div>

          <div style="position: absolute; top: -10px; right: -10px; font-size: 48px;">🔍</div>
          <div style="position: absolute; bottom: -10px; left: -10px; font-size: 48px;">💡</div>
        </div>
      </section>

      <div style="
        background: #FFF;
        border-radius: 32px;
        padding: 28px 36px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.05);
        margin-bottom: 32px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 20px;
        border: 1px solid #EFF6FF;
      ">
        <div style="display: flex; align-items: center; gap: 20px;">
          <div class="avatar-badge" style="width:70px; height:70px; font-size:40px;">
            ${p.avatar.icon}
          </div>
          <div>
            <h4 style="font-size: 22px; font-weight: 900; color: #0F172A;">
              ${p.nama}
            </h4>
            <p style="font-size: 13px; font-weight: 800; color: #F97316; margin-top: 4px;">
              ${p.kelas} SD • Agen Komputasional
            </p>
          </div>
        </div>

        <div style="display: flex; gap: 16px; flex-wrap: wrap;">
          <div style="
            background:#F8FAFC;
            padding: 12px 20px;
            border-radius: 20px;
            text-align:center;
            border: 1px solid #E2E8F0;
          ">
            <span style="font-size:11px; font-weight:800; color:#64748B; display:block;">
              NYAWA ❤️
            </span>
            <span style="font-size:20px; font-weight:900; color:#EF4444;">
              ${nyawa} / 3
            </span>
          </div>

          <div style="
            background:#F8FAFC;
            padding: 12px 20px;
            border-radius: 20px;
            text-align:center;
            border: 1px solid #E2E8F0;
          ">
            <span style="font-size:11px; font-weight:800; color:#64748B; display:block;">
              BINTANG ⭐
            </span>
            <span style="font-size:20px; font-weight:900; color:#F59E0B;">
              ${bintang} Bintang
            </span>
          </div>

          <div style="
            background:#EFF6FF;
            padding: 12px 20px;
            border-radius: 20px;
            text-align:center;
            border: 1px solid #BFDBFE;
          ">
            <span style="font-size:11px; font-weight:800; color:#1D4ED8; display:block;">
              XP KODING
            </span>
            <span style="font-size:20px; font-weight:900; color:#2563EB;">
              ${xp} XP
            </span>
          </div>
        </div>
      </div>

      <h3 style="font-size: 22px; font-weight: 900; color: #1E293B; margin-bottom: 20px;">
        📚 Eksplorasi Utama Detektif:
      </h3>

      <div class="grid-3">
        <div class="module-card materi" onclick="NavigationManager.switchTab('materi')">
          <div class="card-icon-box">📚</div>
          <h4>Dashboard Materi</h4>
          <p>Pelajari algoritma keseharian, urutan langkah, dan logika solusi.</p>
        </div>

        <div class="module-card game" onclick="NavigationManager.switchTab('game')">
          <div class="card-icon-box">🎮</div>
          <h4>Dashboard Game</h4>
          <p>Mainkan 10 ronde acak yang seru dan menantang.</p>
        </div>

        <div class="module-card latihan" onclick="NavigationManager.switchTab('latihan')">
          <div class="card-icon-box">📝</div>
          <h4>Dashboard Latihan</h4>
          <p>Uji pemahamanmu dalam 15 soal interaktif berwaktu otomatis.</p>
        </div>
      </div>
    `;
  }

  static renderLatihanHub() {
    const isDone = StorageManager.get('latihanSelesai', false);
    const skor = StorageManager.get('latihanSkor', 0);
    const container = document.getElementById('view-latihan');
    if (!container) return;

    container.innerHTML = `
      <div style="
        text-align: center;
        max-width: 700px;
        margin: 20px auto;
        background: #FFF;
        padding: 48px 36px;
        border-radius: 36px;
        box-shadow: 0 12px 30px rgba(0,0,0,0.06);
      ">
        <div style="font-size: 80px; margin-bottom: 16px;">📝</div>

        <h3 style="
          font-size: 32px;
          font-weight: 900;
          color: #1E3A8A;
          margin-bottom: 12px;
        ">
          Arena Evaluasi Latihan
        </h3>

        <p style="
          color: #64748B;
          font-size: 16px;
          margin-bottom: 32px;
          line-height: 1.6;
        ">
          Terdapat 15 soal pilihan ganda tentang Algoritma Sederhana & Berpikir Komputasional.
          Waktumu akan dihitung oleh stopwatch detektif!
        </p>

        ${isDone ? `
          <div style="
            background:#FAF5FF;
            border: 2px solid #D8B4FE;
            padding: 24px;
            border-radius: 24px;
            margin-bottom: 28px;
          ">
            <span style="font-size:12px; font-weight:800; color:#7E22CE;">
              SKOR TERAKHIR KAMU
            </span>
            <span style="
              font-size:42px;
              font-weight:900;
              color:#581C87;
              display:block;
              margin-top:4px;
            ">
              ${skor} / 100
            </span>
          </div>
        ` : ''}

        <button 
          class="btn-primary" 
          style="font-size: 20px; padding: 18px 48px; width: 100%;"
          onclick="QuizManager.startQuiz()"
        >
          ${isDone ? 'KERJAKAN ULANG LATIHAN 🔄' : 'MULAI MENGERJAKAN SOAL 🚀'}
        </button>
      </div>

      <div id="latihan-content-area"></div>
    `;
  }

  static renderRefleksiView() {
    const container = document.getElementById('view-refleksi');
    if (!container) return;

    const saved = StorageManager.get('refleksiData', [false, false, false, false, false]);

    const qs = [
      "☑ Saya dapat mengenal algoritma sederhana.",
      "☑ Saya dapat menyusun langkah dengan benar.",
      "☑ Saya dapat menemukan kesalahan urutan.",
      "☑ Saya dapat memecahkan masalah sederhana.",
      "☑ Saya senang belajar dengan Detektif Algoritma."
    ];

    let items = '';

    qs.forEach((txt, i) => {
      items += `
        <label 
          class="drag-item" 
          style="cursor:pointer;" 
          onclick="NavigationManager.toggleRefleksi(${i})"
        >
          <input 
            type="checkbox" 
            id="ref_${i}" 
            ${saved[i] ? 'checked' : ''} 
            style="width:24px; height:24px; accent-color:#3B82F6;" 
          />
          <span style="font-size:17px; color:#1E293B; font-weight:800;">
            ${txt.substring(2)}
          </span>
        </label>
      `;
    });

    container.innerHTML = `
      <div style="max-width: 650px; margin: 0 auto;">
        <div style="
          background: #FFF;
          padding: 40px;
          border-radius: 36px;
          box-shadow: 0 12px 30px rgba(0,0,0,0.06);
          text-align: center;
        ">
          <span style="font-size: 64px;">🌟</span>

          <h3 style="
            font-size: 28px;
            font-weight: 900;
            color: #1E3A8A;
            margin: 12px 0 8px;
          ">
            Jurnal Refleksi Mandiri
          </h3>

          <p style="color: #64748B; font-size: 15px; margin-bottom: 28px;">
            Centang pernyataan yang sudah kamu kuasai dengan jujur ya!
          </p>

          <div style="
            display:flex;
            flex-direction:column;
            gap:14px;
            text-align:left;
            margin-bottom:28px;
          ">
            ${items}
          </div>

          <button 
            class="btn-success" 
            style="width:100%; font-size:18px; padding:16px;"
            onclick="window.showCustomModal(
              '🌟 Jurnal Tersimpan',
              '✔ Jurnal refleksi berhasil disimpan ke memori perangkat!',
              'Siap!',
              () => NavigationManager.switchTab('beranda')
            );"
          >
            SIMPAN REFLEKSI DIRI ⭐
          </button>
        </div>
      </div>
    `;
  }

  static toggleRefleksi(idx) {
    let cur = StorageManager.get('refleksiData', [false, false, false, false, false]);
    cur[idx] = !cur[idx];
    StorageManager.set('refleksiData', cur);
    ThemeManager.playSound('click');
  }
}

class GameMainManager {
  static currentMissionIdx = 0;
  static missionSequence = [];

  static renderGameHub() {
    const container = document.getElementById('view-game');
    if (!container) return;

    let seq = StorageManager.get('dashboardMissionSeq', null);

    if (!seq || seq.length !== 10) {
      seq = [
        { game: 1, idx: 0, title: 'Detektif Algoritma (Ronde 1)' },
        { game: 1, idx: 1, title: 'Detektif Algoritma (Ronde 2)' },
        { game: 2, idx: 0, title: 'Susun Kartu Langkah (Ronde 1)' },
        { game: 2, idx: 1, title: 'Susun Kartu Langkah (Ronde 2)' },
        { game: 3, idx: 0, title: 'Robot Perintah Grid (Ronde 1)' },
        { game: 3, idx: 1, title: 'Robot Perintah Grid (Ronde 2)' },
        { game: 4, idx: 0, title: 'Puzzle Urutan Gambar (Ronde 1)' },
        { game: 4, idx: 1, title: 'Puzzle Urutan Gambar (Ronde 2)' },
        { game: 5, idx: 0, title: 'Pilih Solusi Kasus (Ronde 1)' },
        { game: 5, idx: 1, title: 'Pilih Solusi Kasus (Ronde 2)' }
      ];

      for (let i = seq.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [seq[i], seq[j]] = [seq[j], seq[i]];
      }

      StorageManager.set('dashboardMissionSeq', seq);
      StorageManager.set('dashboardMissionIdx', 0);
    }

    this.missionSequence = seq;
    this.currentMissionIdx = Number(StorageManager.get('dashboardMissionIdx', 0)) || 0;

    if (this.currentMissionIdx < 0) this.currentMissionIdx = 0;
    if (this.currentMissionIdx > 10) this.currentMissionIdx = 10;

    StorageManager.set('dashboardMissionIdx', this.currentMissionIdx);

    const missionNow = Math.min(this.currentMissionIdx + 1, 10);
    const progressPercent = Math.min((this.currentMissionIdx / 10) * 100, 100);

    container.innerHTML = `
      <style>
        #view-game {
          position: relative !important;
          padding: 26px 16px 70px !important;
          overflow: visible !important;
        }

        #game-dashboard-wrapper {
          width: 100%;
          max-width: 1120px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .game-top-card-fixed {
          background: linear-gradient(135deg, #1E3A8A, #3B82F6);
          color: white;
          padding: 22px 26px;
          border-radius: 30px;
          margin-bottom: 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
          box-shadow: 0 14px 34px rgba(30, 58, 138, 0.22);
          overflow: hidden;
        }

        .game-top-left-fixed {
          display: flex;
          align-items: center;
          gap: 16px;
          min-width: 260px;
        }

        .game-icon-fixed {
          width: 66px;
          height: 66px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.16);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 38px;
          flex-shrink: 0;
        }

        .game-tag-fixed {
          display: inline-block;
          font-size: 11px;
          font-weight: 900;
          background: #22C55E;
          color: white;
          padding: 5px 12px;
          border-radius: 999px;
          text-transform: uppercase;
          letter-spacing: 1px;
          line-height: 1;
        }

        .game-title-fixed {
          font-size: 24px;
          font-weight: 900;
          margin: 8px 0 0;
          line-height: 1.1;
        }

        .game-top-right-fixed {
          display: flex;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }

        .game-progress-text-fixed {
          text-align: right;
          min-width: 150px;
        }

        .game-progress-text-fixed small {
          display: block;
          font-size: 12px;
          opacity: 0.88;
          font-weight: 800;
          margin-bottom: 4px;
        }

        .game-progress-text-fixed strong {
          display: block;
          font-size: 21px;
          color: #FDE047;
          font-weight: 900;
        }

        .game-actions-fixed {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .game-actions-fixed button {
          border: 0;
          outline: none;
          padding: 11px 16px;
          border-radius: 16px;
          font-size: 13px;
          font-weight: 900;
          cursor: pointer;
          pointer-events: auto;
          box-shadow: 0 6px 16px rgba(15, 23, 42, 0.12);
        }

        .game-btn-reset-fixed {
          background: rgba(255, 255, 255, 0.18);
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.32) !important;
        }

        .game-btn-logout-fixed {
          background: #EF4444;
          color: white;
          border: 1px solid #DC2626 !important;
        }

        .game-progress-bar-fixed {
          width: 100%;
          height: 14px;
          background: #E2E8F0;
          border-radius: 999px;
          overflow: hidden;
          margin: 0 0 18px;
          border: 1px solid #CBD5E1;
        }

        .game-progress-fill-fixed {
          height: 100%;
          width: ${progressPercent}%;
          background: linear-gradient(90deg, #22C55E, #3B82F6);
          border-radius: 999px;
          transition: width 0.35s ease;
        }

        .game-step-list-fixed {
          display: flex;
          gap: 8px;
          margin-bottom: 22px;
          overflow-x: auto;
          padding: 5px 4px 8px;
        }

        .game-step-pill-fixed {
          flex: 1;
          min-width: 46px;
          padding: 10px 6px;
          border-radius: 16px;
          text-align: center;
          font-weight: 900;
          font-size: 14px;
          transition: all 0.25s ease;
        }

        #dashboard-mission-stage {
          width: 100%;
          background: #FFFFFF;
          border-radius: 30px;
          padding: 24px;
          box-shadow: 0 14px 35px rgba(15, 23, 42, 0.08);
          border: 1px solid #E2E8F0;
          position: relative;
          z-index: 3;
          overflow: visible;
        }

        .game-content-area {
          display: none;
          width: 100%;
          position: relative;
          z-index: 4;
        }

        #dashboard-mission-stage [style*="position: fixed"],
        #dashboard-mission-stage [style*="position:fixed"],
        #dashboard-mission-stage [style*="position: sticky"],
        #dashboard-mission-stage [style*="position:sticky"] {
          position: static !important;
          inset: auto !important;
          left: auto !important;
          right: auto !important;
          top: auto !important;
          bottom: auto !important;
          transform: none !important;
        }

        #dashboard-mission-stage .mission-nav,
        #dashboard-mission-stage .game-nav,
        #dashboard-mission-stage .game-controls,
        #dashboard-mission-stage .navigation-row,
        #dashboard-mission-stage .bottom-nav {
          position: static !important;
          width: 100% !important;
          margin: 18px 0 0 !important;
          transform: none !important;
        }

        @media (max-width: 768px) {
          #view-game {
            padding: 18px 10px 80px !important;
          }

          .game-top-card-fixed {
            padding: 20px;
            border-radius: 24px;
            align-items: flex-start;
          }

          .game-top-left-fixed {
            width: 100%;
          }

          .game-top-right-fixed {
            width: 100%;
            justify-content: space-between;
          }

          .game-progress-text-fixed {
            text-align: left;
          }

          .game-actions-fixed {
            width: 100%;
          }

          .game-actions-fixed button {
            flex: 1;
          }

          #dashboard-mission-stage {
            padding: 16px;
            border-radius: 24px;
          }

          .game-title-fixed {
            font-size: 21px;
          }
        }
      </style>

      <div id="game-dashboard-wrapper">
        <div class="game-top-card-fixed">
          <div class="game-top-left-fixed">
            <div class="game-icon-fixed">🎮</div>
            <div>
              <span class="game-tag-fixed">Petualangan Acak</span>
              <h3 class="game-title-fixed">Dashboard Misi Detektif Cilik</h3>
            </div>
          </div>

          <div class="game-top-right-fixed">
            <div class="game-progress-text-fixed">
              <small>Progress Petualangan</small>
              <strong>Misi ${missionNow} / 10</strong>
            </div>

            <div class="game-actions-fixed">
              <button class="game-btn-reset-fixed" onclick="GameMainManager.restartDashboard()">
                🔄 Acak Ulang
              </button>
              <button class="game-btn-logout-fixed" onclick="window.logoutPeserta()">
                🚪 Logout
              </button>
            </div>
          </div>
        </div>

        <div class="game-progress-bar-fixed">
          <div class="game-progress-fill-fixed"></div>
        </div>

        <div id="dashboard-mission-stage">
          <div id="game1-content-area" class="game-content-area"></div>
          <div id="game2-content-area" class="game-content-area"></div>
          <div id="game3-content-area" class="game-content-area"></div>
          <div id="game4-content-area" class="game-content-area"></div>
          <div id="game5-content-area" class="game-content-area"></div>
        </div>
      </div>
    `;

    if (this.currentMissionIdx >= 10) {
      this.renderGrandVictory();
    } else {
      this.launchMission(this.currentMissionIdx);
    }
  }

  static launchMission(missionIdx) {
    if (missionIdx >= 10) {
      this.currentMissionIdx = 10;
      StorageManager.set('dashboardMissionIdx', 10);
      this.renderGameHub();
      return;
    }

    this.currentMissionIdx = missionIdx;
    StorageManager.set('dashboardMissionIdx', missionIdx);

    const m = this.missionSequence[missionIdx];
    const viewGame = document.getElementById('view-game');

    if (!viewGame || !m) return;

    for (let g = 1; g <= 5; g++) {
      const el = viewGame.querySelector(`#game${g}-content-area`);
      if (el) {
        el.style.display = 'none';
        el.innerHTML = '';
      }
    }

    const targetEl = viewGame.querySelector(`#game${m.game}-content-area`);
    if (targetEl) {
      targetEl.style.display = 'block';
    }

    if (m.game === 1) {
      Game1Engine.startLevel(m.idx);
    } else if (m.game === 2) {
      Game2Engine.startLevel(m.idx);
    } else if (m.game === 3) {
      Game3Engine.startLevel(m.idx);
    } else if (m.game === 4) {
      Game4Engine.startLevel(m.idx);
    } else if (m.game === 5) {
      Game5Engine.startLevel(m.idx);
    }

    const wrapper = document.getElementById('game-dashboard-wrapper');
    if (wrapper) {
      wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  static onMissionSuccess(completedIdx) {
    ThemeManager.playSound('correct');
    StorageManager.addXP(40);
    StorageManager.addBintang(2);

    const nextIdx = completedIdx + 1;

    this.currentMissionIdx = nextIdx;
    StorageManager.set('dashboardMissionIdx', nextIdx);

    if (nextIdx >= 10) {
      this.checkAllGamesFinished();
      this.showWinModal(completedIdx, true);
    } else {
      this.showWinModal(completedIdx, false);
    }
  }

  static showWinModal(missionIdx, isGrandFinal) {
    const existing = document.getElementById('mission-win-modal');
    if (existing) existing.remove();

    const m = this.missionSequence[missionIdx];

    const modal = document.createElement('div');
    modal.id = 'mission-win-modal';
    modal.className = 'overlay-screen';
    modal.style.zIndex = '99999';

    modal.innerHTML = `
      <div 
        class="modal-box animate-bounce-short" 
        style="
          border: 4px solid #22C55E;
          max-width: 430px;
          text-align: center;
          padding: 28px 24px;
          border-radius: 28px;
          background: #FFFFFF;
        "
      >
        <div style="font-size: 58px; margin-bottom: 6px;">
          ${isGrandFinal ? '🏆' : '🎉'}
        </div>

        <h3 style="
          font-size: 22px;
          font-weight: 900;
          color: #15803D;
          margin: 8px 0 10px;
          line-height: 1.25;
        ">
          ${isGrandFinal ? '10 MISI BERHASIL DITAKLUKKAN!' : 'MISI SELESAI!'}
        </h3>

        <p style="
          color: #475569;
          font-size: 14px;
          margin-bottom: 14px;
          line-height: 1.5;
        ">
          ${
            isGrandFinal
              ? 'Luar Biasa! Kamu Telah Menguasai Seluruh Tantangan Detektif Cilik.'
              : `Langkahmu tepat untuk tantangan "${m ? m.title : ''}".`
          }
        </p>

        <div style="
          background: #DCFCE7;
          color: #166534;
          padding: 10px 18px;
          border-radius: 16px;
          font-weight: 900;
          font-size: 14px;
          margin-bottom: 20px;
          display: inline-block;
        ">
          +40 XP & +2 Bintang ⭐
        </div>

        <button
          class="btn-primary"
          style="
            width: 100%;
            font-size: 15px;
            padding: 12px 14px;
            border-radius: 16px;
            background: #22C55E;
            border-color: #16A34A;
            cursor: pointer;
            pointer-events: auto;
          "
          onclick="document.getElementById('mission-win-modal').remove(); GameMainManager.renderGameHub();"
        >
          ${isGrandFinal ? '🏆 LIHAT PANGGUNG JUARA' : 'LANJUT MISI BERIKUTNYA ➡'}
        </button>
      </div>
    `;

    document.body.appendChild(modal);
  }

  static renderGrandVictory() {
    const viewGame = document.getElementById('view-game');
    if (!viewGame) return;

    for (let g = 1; g <= 5; g++) {
      const el = viewGame.querySelector(`#game${g}-content-area`);
      if (el) {
        el.style.display = 'none';
        el.innerHTML = '';
      }
    }

    const activeEl = viewGame.querySelector('#game1-content-area');
    if (!activeEl) return;

    activeEl.style.display = 'block';

    activeEl.innerHTML = `
      <div style="
        background: #FFF;
        border-radius: 30px;
        padding: 44px 28px;
        text-align: center;
        box-shadow: 0 15px 35px rgba(0,0,0,0.08);
        border: 4px solid #22C55E;
      ">
        <div style="font-size: 88px; margin-bottom: 16px;" class="animate-bounce">
          🏆
        </div>

        <span style="
          display: inline-block;
          background:#22C55E;
          color:white;
          padding: 8px 16px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 1px;
          text-transform: uppercase;
        ">
          Juara Detektif Algoritma SD
        </span>

        <h2 style="
          font-size: 31px;
          font-weight: 900;
          color: #166534;
          margin: 18px 0 12px;
        ">
          🎉 Hore! Kamu Berhasil Menyelesaikan Semua Tantangan!
        </h2>

        <p style="
          color: #64748B;
          font-size: 16px;
          max-width: 620px;
          margin: 0 auto 30px;
          line-height: 1.6;
        ">
          Kamu telah berhasil menaklukkan 10 misi acak dari Detektif Algoritma,
          Kartu Langkah, Robot Grid, Puzzle Gambar, hingga Solusi Kasus!
        </p>

        <div style="
          display: flex;
          justify-content: center;
          gap: 16px;
          flex-wrap: wrap;
        ">
          <button 
            class="btn-primary" 
            style="font-size: 17px; padding: 15px 28px; border-radius: 18px;"
            onclick="NavigationManager.switchTab('sertifikat')"
          >
            🎓 KLAIM SERTIFIKAT KODING
          </button>

          <button 
            class="btn-secondary" 
            style="font-size: 17px; padding: 15px 28px; border-radius: 18px;"
            onclick="GameMainManager.restartDashboard()"
          >
            🔄 MAINKAN 10 RONDE ACAK LAGI
          </button>
        </div>
      </div>
    `;
  }

  static restartDashboard() {
    StorageManager.remove('dashboardMissionSeq');
    StorageManager.set('dashboardMissionIdx', 0);
    ThemeManager.playSound('click');
    this.renderGameHub();
  }

  static onMissionFail(customMsg, retryCallback) {
    ThemeManager.playSound('wrong');

    const left = StorageManager.loseNyawa();

    if (left <= 0) {
      this.showGameOverModal();
    } else {
      this.showWrongModal(customMsg, retryCallback);
    }
  }

  static showWrongModal(customMsg, retryCallback) {
    const existing = document.getElementById('mission-wrong-modal');
    if (existing) existing.remove();

    const nyawa = StorageManager.getNyawa();

    const modal = document.createElement('div');
    modal.id = 'mission-wrong-modal';
    modal.className = 'overlay-screen';
    modal.style.zIndex = '99999';

    modal.innerHTML = `
      <div 
        class="modal-box animate-bounce-short" 
        style="
          border: 4px solid #EF4444;
          max-width: 430px;
          text-align: center;
          background: #FFF;
          padding: 28px 24px;
          border-radius: 28px;
        "
      >
        <div style="font-size: 64px; margin-bottom: 8px;">😅💔</div>

        <h3 style="
          font-size: 23px;
          font-weight: 900;
          color: #DC2626;
          margin: 10px 0;
        ">
          UPS, JAWABAN SALAH!
        </h3>

        <p style="
          color: #334155;
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 16px;
          line-height: 1.5;
        ">
          ${customMsg || 'Susunan atau pilihanmu masih keliru. Yuk teliti lagi gambarnya!'}
        </p>

        <div style="
          background: #FEF2F2;
          color: #991B1B;
          padding: 10px 18px;
          border-radius: 18px;
          font-weight: 900;
          font-size: 14px;
          margin-bottom: 22px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: 2px solid #F87171;
        ">
          <span>❤️</span>
          <span>Nyawa Hilang 1 • Sisa: ${nyawa}</span>
        </div>

        <button 
          class="btn-primary" 
          style="
            width: 100%;
            font-size: 15px;
            padding: 13px;
            background: #EF4444;
            border-color: #DC2626;
            border-radius: 16px;
            cursor: pointer;
          "
          onclick="document.getElementById('mission-wrong-modal').remove(); ${retryCallback || ''}"
        >
          🔄 COBA LAGI
        </button>
      </div>
    `;

    document.body.appendChild(modal);
  }

  static showGameOverModal() {
    const existing = document.getElementById('mission-gameover-modal');
    if (existing) existing.remove();

    const modal = document.createElement('div');
    modal.id = 'mission-gameover-modal';
    modal.className = 'overlay-screen';
    modal.style.zIndex = '99999';

    modal.innerHTML = `
      <div 
        class="modal-box animate-bounce-short" 
        style="
          border: 4px solid #EF4444;
          background: #FFF5F5;
          max-width: 430px;
          text-align: center;
          padding: 28px 24px;
          border-radius: 28px;
        "
      >
        <div style="font-size: 68px; margin-bottom: 8px;">💔😭</div>

        <h3 style="
          font-size: 24px;
          font-weight: 900;
          color: #991B1B;
          margin: 12px 0;
        ">
          NYAWA KAMU HABIS!
        </h3>

        <p style="
          color: #7F1D1D;
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 22px;
          line-height: 1.5;
        ">
          Jangan bersedih! Detektif Algo memberi kamu 3 Nyawa penuh kembali
          agar kamu bisa menaklukkan misi ini.
        </p>

        <button 
          class="btn-primary" 
          style="
            background:#EF4444;
            border-color:#DC2626;
            width:100%;
            font-size:15px;
            padding:13px;
            border-radius:16px;
            cursor:pointer;
          "
          onclick="
            StorageManager.restoreNyawa();
            document.getElementById('mission-gameover-modal').remove();
            GameMainManager.launchMission(GameMainManager.currentMissionIdx);
          "
        >
          ❤️ ISI ULANG 3 NYAWA & COBA LAGI 🚀
        </button>
      </div>
    `;

    document.body.appendChild(modal);
  }

  static checkAllGamesFinished() {
    StorageManager.set('gameSelesai', true);
    StorageManager.checkAllCompletion();
  }
}