/**
 * ==========================================================================
 * 🥈 DETEKTIF ALGORITMA - BADGE MODULE
 * ==========================================================================
 */

class BadgeManager {
  static evaluateAndAward() {
    const materi = StorageManager.get('materiSelesai', false);
    const game = StorageManager.get('gameSelesai', false);
    const latihan = StorageManager.get('latihanSelesai', false);
    const skor = StorageManager.get('latihanSkor', 0);

    let currentBadge = StorageManager.get('badgePeserta', '');

    if (materi && game && latihan) {
      let earned = '🥉 Agen Pemula';
      if (skor >= 90) {
        earned = '🥇 Master Algoritma';
      } else if (skor >= 80) {
        earned = '🥈 Detektif Algoritma';
      } else if (skor >= 60) {
        earned = '🥉 Agen Pemula';
      }

      if (currentBadge !== earned) {
        StorageManager.set('badgePeserta', earned);
        ThemeManager.playSound('win');
        ConfettiEngine.launch();
        this.showCongratsPopup(earned);
      }
    }
  }

  static showCongratsPopup(badgeName) {
    const overlay = document.createElement('div');
    overlay.className = 'overlay-screen';
    overlay.style.zIndex = '99999';
    overlay.innerHTML = `
      <div class="modal-box" style="border: 4px solid #FACC15; background: #FFFBEB;">
        <div style="font-size: 72px; animation: bounceShort 1s infinite;">🏆</div>
        <h2 style="color: #B45309; font-size: 26px; font-weight: 900; margin: 12px 0;">SELAMAT KAMU LULUS!</h2>
        <p style="color: #78350F; font-size: 15px; margin-bottom: 20px;">Kamu telah menuntaskan seluruh misi Detektif Algoritma!</p>
        <div style="background: #FFF; padding: 16px; border-radius: 20px; border: 2px solid #FDE68A; margin-bottom: 24px;">
           <span style="font-size: 12px; font-weight: 800; color: #D97706; display: block;">PREDIKAT KAMU</span>
           <span style="font-size: 24px; font-weight: 900; color: #1E3A8A;">${badgeName}</span>
        </div>
        <button class="btn-primary" style="width: 100%; font-size: 18px;" onclick="this.closest('.overlay-screen').remove(); NavigationManager.switchTab('koleksi-badge');">
           LIHAT BADGE SAYA ⭐
        </button>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  static renderBadgeView() {
    const container = document.getElementById('badge-content-area');
    if (!container) return;

    const badge = StorageManager.get('badgePeserta', '');
    const materi = StorageManager.get('materiSelesai', false);
    const game = StorageManager.get('gameSelesai', false);
    const latihan = StorageManager.get('latihanSelesai', false);

    container.innerHTML = `
      <div style="text-align: center; max-width: 600px; margin: 0 auto; background: #FFF; padding: 40px; border-radius: 36px; box-shadow: 0 20px 40px rgba(0,0,0,0.08);">
        <div style="font-size: 80px; margin-bottom: 16px;">${badge ? badge.split(' ')[0] : '🔒'}</div>
        <h3 style="font-size: 28px; font-weight: 900; color: #1E293B; margin-bottom: 8px;">
          ${badge ? badge : 'Badge Belum Terbuka'}
        </h3>
        <p style="color: #64748B; font-size: 15px; margin-bottom: 28px;">
          ${badge ? 'Luar biasa! Kamu adalah kebanggaan Detektif Cilik!' : 'Selesaikan seluruh Materi, Game, dan Latihan Soal dengan nilai minimal 60 untuk membuka badge.'}
        </p>

        <div style="display: flex; flex-direction: column; gap: 12px; text-align: left; background: #F8FAFC; padding: 20px; border-radius: 24px; border: 1px solid #E2E8F0;">
          <div style="display: flex; align-items: center; justify-content: space-between; font-weight: 800; font-size: 15px;">
            <span>📚 Membaca Seluruh Materi</span>
            <span style="color: ${materi ? '#22C55E' : '#94A3B8'};">${materi ? 'SELESAI ✅' : 'BELUM ❌'}</span>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; font-weight: 800; font-size: 15px;">
            <span>🎮 Menaklukkan Seluruh Game</span>
            <span style="color: ${game ? '#22C55E' : '#94A3B8'};">${game ? 'SELESAI ✅' : 'BELUM ❌'}</span>
          </div>
          <div style="display: flex; align-items: center; justify-content: space-between; font-weight: 800; font-size: 15px;">
            <span>📝 Mengerjakan Evaluasi Latihan</span>
            <span style="color: ${latihan ? '#22C55E' : '#94A3B8'};">${latihan ? 'SELESAI ✅' : 'BELUM ❌'}</span>
          </div>
        </div>

        ${badge ? `
          <div style="margin-top: 28px;">
            <button class="btn-success" style="width: 100%; font-size: 18px; padding: 18px;" onclick="NavigationManager.switchTab('sertifikat');">
              BUKA SERTIFIKAT DIGITAL 📜
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }
}
