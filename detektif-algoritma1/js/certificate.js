/**
 * ==========================================================================
 * 🥈 DETEKTIF ALGORITMA - CERTIFICATE MODULE (High-Res Canvas Generator)
 * ==========================================================================
 */

class CertificateGenerator {
  static renderCertificateView() {
    const container = document.getElementById('certificate-content-area');
    if (!container) return;

    const materi = StorageManager.get('materiSelesai', false);
    const game = StorageManager.get('gameSelesai', false);
    const latihan = StorageManager.get('latihanSelesai', false);

    if (!materi || !game || !latihan) {
      container.innerHTML = `
        <div style="text-align: center; max-width: 550px; margin: 40px auto; background: #FFF; padding: 48px 32px; border-radius: 36px; box-shadow: 0 12px 30px rgba(0,0,0,0.06);">
          <div style="font-size: 72px; margin-bottom: 16px;">🔒</div>
          <h3 style="font-size: 24px; font-weight: 900; color: #1E293B; margin-bottom: 12px;">Sertifikat Terkunci</h3>
          <p style="color: #64748B; font-size: 15px; line-height: 1.6;">
            Sertifikat resmi hanya dapat dibuka apabila kamu telah menyelesaikan seluruh pembelajaran (Materi, Game, dan Latihan Soal) serta memperoleh Badge Digital.
          </p>
        </div>
      `;
      return;
    }

    const p = StorageManager.getParticipant();
    const skor = StorageManager.get('latihanSkor', 100);
    const badge = StorageManager.get('badgePeserta', '🥇 Master Algoritma');
    const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    container.innerHTML = `
      <div style="max-width: 850px; margin: 0 auto; display: flex; flex-direction: column; align-items: center; gap: 24px;">
        <div id="cert-canvas-container" style="width: 100%; overflow-x: auto; display: flex; justify-content: center; background: #E2E8F0; padding: 20px; border-radius: 32px; box-shadow: inset 0 2px 10px rgba(0,0,0,0.1);">
           <canvas id="certCanvas" width="1200" height="850" style="width: 100%; max-width: 750px; height: auto; border-radius: 16px; box-shadow: 0 20px 40px rgba(0,0,0,0.2); background: #FFF;"></canvas>
        </div>
        <div style="display: flex; gap: 16px; flex-wrap: wrap; justify-content: center;">
           <button class="btn-primary" style="font-size: 18px; padding: 16px 36px;" onclick="CertificateGenerator.downloadPNG()">
             UNDUH SERTIFIKAT (PNG) 📥
           </button>
           <button class="btn-secondary" style="font-size: 16px;" onclick="window.print()">
             CETAK DOKUMEN 🖨️
           </button>
        </div>
      </div>
    `;

    setTimeout(() => this.drawCanvas(p.nama, p.kelas, skor, badge, today), 100);
  }

  static drawCanvas(nama, kelas, skor, badge, tanggal) {
    const canvas = document.getElementById('certCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // Background
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, 1200, 850);

    // Outer Border
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 24;
    ctx.strokeRect(30, 30, 1140, 790);

    // Inner Gold Border
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 6;
    ctx.strokeRect(52, 52, 1096, 746);

    // Top Header Banner
    ctx.fillStyle = '#1E3A8A';
    ctx.beginPath();
    ctx.moveTo(52, 52);
    ctx.lineTo(1148, 52);
    ctx.lineTo(1148, 180);
    ctx.quadraticCurveTo(600, 240, 52, 180);
    ctx.closePath();
    ctx.fill();

    // App Logo Title in Banner
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '900 48px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🥈 DETEKTIF ALGORITMA', 600, 120);
    ctx.fillStyle = '#FACC15';
    ctx.font = '700 22px Inter, sans-serif';
    ctx.fillText('"Temukan Kesalahan, Susun Solusi!"', 600, 160);

    // Certificate Title
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 52px Inter, sans-serif';
    ctx.fillText('SERTIFIKAT PENGHARGAAN', 600, 290);

    ctx.fillStyle = '#64748B';
    ctx.font = '600 24px Inter, sans-serif';
    ctx.fillText('Diberikan dengan bangga kepada:', 600, 340);

    // Recipient Name
    ctx.fillStyle = '#2563EB';
    ctx.font = '900 64px Inter, sans-serif';
    ctx.fillText(nama, 600, 420);

    // Underline
    ctx.strokeStyle = '#F97316';
    ctx.lineWidth = 4;
    ctx.beginPath();
    const metrics = ctx.measureText(nama);
    const w = metrics.width || 400;
    ctx.moveTo(600 - w / 2 - 20, 440);
    ctx.lineTo(600 + w / 2 + 20, 440);
    ctx.stroke();

    // Class & Description
    ctx.fillStyle = '#334155';
    ctx.font = '800 28px Inter, sans-serif';
    ctx.fillText(`Peserta Didik ${kelas} SD`, 600, 490);

    ctx.fillStyle = '#475569';
    ctx.font = '500 22px Inter, sans-serif';
    ctx.fillText('Atas keberhasilannya menuntaskan seluruh pembelajaran Keterampilan Koding & AI (KKA)', 600, 540);
    ctx.fillText('Elemen Berpikir Komputasional - Subunit Pemanfaatan Algoritma Sederhana', 600, 575);

    // Stats Boxes at Bottom
    // Predikat Box
    ctx.fillStyle = '#EFF6FF';
    ctx.strokeStyle = '#BFDBFE';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(250, 630, 320, 120, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1E40AF';
    ctx.font = '800 18px Inter, sans-serif';
    ctx.fillText('PREDIKAT PENGHARGAAN', 410, 665);
    ctx.fillStyle = '#0F172A';
    ctx.font = '900 32px Inter, sans-serif';
    ctx.fillText(badge, 410, 715);

    // Score Box
    ctx.fillStyle = '#FEFCE8';
    ctx.strokeStyle = '#FEF08A';
    ctx.beginPath();
    ctx.roundRect(630, 630, 320, 120, 20);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#854D0E';
    ctx.font = '800 18px Inter, sans-serif';
    ctx.fillText('NILAI EVALUASI', 790, 665);
    ctx.fillStyle = '#CA8A04';
    ctx.font = '900 42px Inter, sans-serif';
    ctx.fillText(`${skor} / 100`, 790, 715);

    // Date & Stamp
    ctx.fillStyle = '#94A3B8';
    ctx.font = '600 18px Inter, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`Diterbitkan: ${tanggal}`, 1110, 790);

    ctx.textAlign = 'left';
    ctx.fillText('ID: KID-FaseA-2026', 80, 790);
  }

  static downloadPNG() {
    const canvas = document.getElementById('certCanvas');
    if (!canvas) return;
    const p = StorageManager.getParticipant();
    const link = document.createElement('a');
    link.download = `Sertifikat_DetektifAlgoritma_${p.nama.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }
}
