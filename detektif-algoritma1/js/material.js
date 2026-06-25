/**
 * ==========================================================================
 * 🥈 DETEKTIF ALGORITMA - MATERIAL MODULE (Interactive Learning Dashboard)
 * ==========================================================================
 */

class MaterialManager {
  static currentTab = 'mengamati';

  static init() {
    this.render();
  }

  static switchSection(secId) {
    this.currentTab = secId;
    this.render();
    ThemeManager.playSound('click');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  static render() {
    const container = document.getElementById('materi-content-area');
    if (!container) return;

    container.innerHTML = `
      <!-- Materi Sub-Navigation Tabs -->
      <div style="display: flex; gap: 10px; margin-bottom: 28px; overflow-x: auto; padding-bottom: 8px;">
        <button class="nav-item ${this.currentTab === 'mengamati' ? 'active' : ''}" style="padding: 12px 20px; border-radius: 999px;" onclick="MaterialManager.switchSection('mengamati')">
           👀 Ayo Mengamati
        </button>
        <button class="nav-item ${this.currentTab === 'materi1' ? 'active' : ''}" style="padding: 12px 20px; border-radius: 999px;" onclick="MaterialManager.switchSection('materi1')">
           📖 1. Apa Itu Algoritma?
        </button>
        <button class="nav-item ${this.currentTab === 'materi2' ? 'active' : ''}" style="padding: 12px 20px; border-radius: 999px;" onclick="MaterialManager.switchSection('materi2')">
           🧩 2. Urutan & Kesalahan
        </button>
        <button class="nav-item ${this.currentTab === 'materi3' ? 'active' : ''}" style="padding: 12px 20px; border-radius: 999px;" onclick="MaterialManager.switchSection('materi3')">
           💡 3. Solusi Masalah
        </button>
      </div>

      <div class="animate-fade-in" id="materi-body">
        ${this.getSectionHTML(this.currentTab)}
      </div>

      <!-- Bottom Pagination Bar inside Materi -->
      <div style="margin-top: 40px; display: flex; justify-content: space-between; align-items: center; padding-top: 24px; border-top: 2px solid #E2E8F0;">
        ${this.getPrevNextButtons()}
      </div>
    `;
  }

  static getSectionHTML(tab) {
    if (tab === 'mengamati') {
      return `
        <div style="background: #FFF; border-radius: 36px; padding: 36px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); text-align: center;">
          <span class="hero-tag" style="background: #FEF08A; color: #854D0E; margin-bottom: 16px;">Pendahuluan Fase A</span>
          <h3 style="font-size: 32px; font-weight: 900; color: #1E293B; margin-bottom: 16px;">👀 Ayo Mengamati Kegiatan Sekitar!</h3>
          <p style="color: #64748B; font-size: 16px; max-width: 600px; margin: 0 auto 28px;">
            Perhatikan ilustrasi di bawah ini. Sebelum berangkat ke sekolah, Detektif Budi melakukan beberapa persiapan.
          </p>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin-bottom: 32px;">
            <div style="background: #EFF6FF; padding: 24px; border-radius: 28px; border: 2px solid #BFDBFE;">
               <div style="font-size: 56px; margin-bottom: 12px;">⏰</div>
               <h4 style="font-weight: 800; color: #1E3A8A;">1. Bangun Tidur</h4>
            </div>
            <div style="background: #EFF6FF; padding: 24px; border-radius: 28px; border: 2px solid #BFDBFE;">
               <div style="font-size: 56px; margin-bottom: 12px;">🧼</div>
               <h4 style="font-weight: 800; color: #1E3A8A;">2. Mandi Pagi</h4>
            </div>
            <div style="background: #EFF6FF; padding: 24px; border-radius: 28px; border: 2px solid #BFDBFE;">
               <div style="font-size: 56px; margin-bottom: 12px;">👕</div>
               <h4 style="font-weight: 800; color: #1E3A8A;">3. Pakai Seragam</h4>
            </div>
            <div style="background: #EFF6FF; padding: 24px; border-radius: 28px; border: 2px solid #BFDBFE;">
               <div style="font-size: 56px; margin-bottom: 12px;">🎒</div>
               <h4 style="font-weight: 800; color: #1E3A8A;">4. Berangkat Sekolah</h4>
            </div>
          </div>

          <div style="background: #FFFBEB; border: 3px dashed #F59E0B; padding: 28px; border-radius: 28px;">
            <h4 style="font-size: 20px; font-weight: 900; color: #B45309; margin-bottom: 12px;">🤔 Pertanyaan Detektif:</h4>
            <p style="font-size: 18px; font-weight: 800; color: #1E293B; margin-bottom: 20px;">
              "Apakah kegiatan di atas dilakukan secara acak atau harus berurutan?"
            </p>
            <div style="display: flex; gap: 16px; justify-content: center; flex-wrap: wrap;">
               <button class="btn-primary" style="background: #22C55E; font-size: 16px;" onclick="MaterialManager.checkMengamati('berurutan')">
                 ✔ Harus Berurutan!
               </button>
               <button class="btn-secondary" style="background: #EF4444; color: #FFF; border: none; font-size: 16px;" onclick="MaterialManager.checkMengamati('acak')">
                 ❓ Bisa Secara Acak
               </button>
            </div>
            <div id="mengamati-feedback" style="margin-top: 20px; font-weight: 800; font-size: 16px;"></div>
          </div>
        </div>
      `;
    } else if (tab === 'materi1') {
      return `
        <div style="background: #FFF; border-radius: 36px; padding: 36px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
          <h3 style="font-size: 32px; font-weight: 900; color: #2563EB; margin-bottom: 16px;">📖 Apa Itu Algoritma?</h3>
          <p style="font-size: 16px; color: #334155; line-height: 1.7; margin-bottom: 24px;">
            <strong>Algoritma</strong> adalah urutan langkah-langkah yang teratur untuk menyelesaikan suatu pekerjaan atau masalah. Jika urutannya tepat, pekerjaan akan berhasil dengan sempurna!
          </p>

          <div style="background: #F0FDF4; border-left: 8px solid #22C55E; padding: 20px 24px; border-radius: 16px; margin-bottom: 32px;">
            <h4 style="color: #15803D; font-weight: 900; font-size: 18px; margin-bottom: 6px;">💡 Fungsi Algoritma:</h4>
            <p style="color: #166534; font-size: 15px;">Membantu kita berpikir rapi, teratur, tidak bingung, dan menghindari kesalahan saat melakukan sesuatu.</p>
          </div>

          <h4 style="font-size: 22px; font-weight: 900; color: #1E293B; margin-bottom: 20px;">🌟 Contoh Algoritma Sehari-hari:</h4>

          <!-- Contoh 1 -->
          <div style="background: #F8FAFC; border: 2px solid #E2E8F0; border-radius: 28px; padding: 24px; margin-bottom: 20px;">
             <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
               <span style="font-size: 36px;">🪥</span>
               <h5 style="font-size: 20px; font-weight: 900; color: #0F172A;">Algoritma Menggosok Gigi</h5>
             </div>
             <!-- Flowchart -->
             <div style="display: flex; align-items: center; gap: 10px; overflow-x: auto; padding: 10px 0;">
                <div class="stat-pill" style="background:#EFF6FF; border-color:#93C5FD;">1. Siapkan Sikat & Odol</div> ➔
                <div class="stat-pill" style="background:#EFF6FF; border-color:#93C5FD;">2. Taruh Odol di Sikat</div> ➔
                <div class="stat-pill" style="background:#EFF6FF; border-color:#93C5FD;">3. Gosok Gigi Rata</div> ➔
                <div class="stat-pill" style="background:#EFF6FF; border-color:#93C5FD;">4. Kumur Air Bersih</div>
             </div>
          </div>

          <!-- Contoh 2 -->
          <div style="background: #F8FAFC; border: 2px solid #E2E8F0; border-radius: 28px; padding: 24px; margin-bottom: 20px;">
             <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
               <span style="font-size: 36px;">🥛</span>
               <h5 style="font-size: 20px; font-weight: 900; color: #0F172A;">Algoritma Membuat Susu Hangat</h5>
             </div>
             <div style="display: flex; align-items: center; gap: 10px; overflow-x: auto; padding: 10px 0;">
                <div class="stat-pill" style="background:#FEF3C7; border-color:#FCD34D;">1. Ambil Gelas</div> ➔
                <div class="stat-pill" style="background:#FEF3C7; border-color:#FCD34D;">2. Masukkan Bubuk Susu</div> ➔
                <div class="stat-pill" style="background:#FEF3C7; border-color:#FCD34D;">3. Tuang Air Hangat</div> ➔
                <div class="stat-pill" style="background:#FEF3C7; border-color:#FCD34D;">4. Aduk Hingga Larut</div>
             </div>
          </div>

          <!-- Contoh 3 -->
          <div style="background: #F8FAFC; border: 2px solid #E2E8F0; border-radius: 28px; padding: 24px;">
             <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 16px;">
               <span style="font-size: 36px;">👐</span>
               <h5 style="font-size: 20px; font-weight: 900; color: #0F172A;">Algoritma Mencuci Tangan</h5>
             </div>
             <div style="display: flex; align-items: center; gap: 10px; overflow-x: auto; padding: 10px 0;">
                <div class="stat-pill" style="background:#DCFCE7; border-color:#86EFAC;">1. Basahi Tangan</div> ➔
                <div class="stat-pill" style="background:#DCFCE7; border-color:#86EFAC;">2. Beri Sabun</div> ➔
                <div class="stat-pill" style="background:#DCFCE7; border-color:#86EFAC;">3. Gosok sela jari</div> ➔
                <div class="stat-pill" style="background:#DCFCE7; border-color:#86EFAC;">4. Bilas & Keringkan</div>
             </div>
          </div>
        </div>
      `;
    } else if (tab === 'materi2') {
      return `
        <div style="background: #FFF; border-radius: 36px; padding: 36px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
          <h3 style="font-size: 32px; font-weight: 900; color: #F97316; margin-bottom: 16px;">🧩 Menyusun Langkah & Menemukan Kesalahan</h3>
          <p style="font-size: 16px; color: #334155; line-height: 1.7; margin-bottom: 24px;">
            Komputer atau robot sangat patuh pada instruksi. Jika kita memberikan instruksi yang salah urutan, hasilnya akan keliru atau bahkan aneh! Tugas Detektif adalah menemukan langkah yang keliru.
          </p>

          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
            <!-- Kasus 1 -->
            <div style="background: #FFF5F5; border: 2px solid #FECACA; border-radius: 28px; padding: 24px;">
              <span style="font-size: 40px;">👟</span>
              <h4 style="color: #991B1B; font-weight: 900; font-size: 18px; margin: 10px 0;">Kesalahan Memakai Sepatu</h4>
              <p style="color: #7F1D1D; font-size: 14px; margin-bottom: 12px;">
                ❌ Urutan Salah:<br/>1. Pakai Sepatu <br/>2. Pakai Kaus Kaki
              </p>
              <div style="background:#FFF; padding: 12px; border-radius: 14px; font-size: 14px; font-weight: 800; color: #16A34A;">
                ✅ Solusi Benar:<br/>Pakai kaus kaki dulu, baru pakai sepatu!
              </div>
            </div>

            <!-- Kasus 2 -->
            <div style="background: #FFF5F5; border: 2px solid #FECACA; border-radius: 28px; padding: 24px;">
              <span style="font-size: 40px;">🍵</span>
              <h4 style="color: #991B1B; font-weight: 900; font-size: 18px; margin: 10px 0;">Kesalahan Membuat Teh</h4>
              <p style="color: #7F1D1D; font-size: 14px; margin-bottom: 12px;">
                ❌ Urutan Salah:<br/>1. Tuang Air Panas <br/>2. Masukkan Celup Teh ke luar gelas
              </p>
              <div style="background:#FFF; padding: 12px; border-radius: 14px; font-size: 14px; font-weight: 800; color: #16A34A;">
                ✅ Solusi Benar:<br/>Taruh kantong teh di dalam gelas, lalu tuang air panas!
              </div>
            </div>

            <!-- Kasus 3 -->
            <div style="background: #FFF5F5; border: 2px solid #FECACA; border-radius: 28px; padding: 24px;">
              <span style="font-size: 40px;">🏫</span>
              <h4 style="color: #991B1B; font-weight: 900; font-size: 18px; margin: 10px 0;">Kesalahan Berangkat Sekolah</h4>
              <p style="color: #7F1D1D; font-size: 14px; margin-bottom: 12px;">
                ❌ Urutan Salah:<br/>1. Berjalan ke sekolah <br/>2. Pamit kepada orang tua di tengah jalan
              </p>
              <div style="background:#FFF; padding: 12px; border-radius: 14px; font-size: 14px; font-weight: 800; color: #16A34A;">
                ✅ Solusi Benar:<br/>Pamit salam dulu di rumah, baru berjalan ke sekolah!
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (tab === 'materi3') {
      return `
        <div style="background: #FFF; border-radius: 36px; padding: 36px; box-shadow: 0 10px 30px rgba(0,0,0,0.05);">
          <h3 style="font-size: 32px; font-weight: 900; color: #A855F7; margin-bottom: 16px;">💡 Pemecahan Masalah Sederhana</h3>
          <p style="font-size: 16px; color: #334155; line-height: 1.7; margin-bottom: 28px;">
            Setiap masalah dalam kehidupan pasti memiliki solusi jika kita memecahkannya langkah demi langkah (Berpikir Komputasional).
          </p>

          <div style="display: flex; flex-direction: column; gap: 24px;">
            <!-- Solusi 1 -->
            <div style="display: flex; gap: 20px; align-items: flex-start; background: #FAF5FF; padding: 24px; border-radius: 28px; border: 2px solid #E9D5FF;">
               <span style="font-size: 50px;">🌱</span>
               <div>
                  <h4 style="font-size: 20px; font-weight: 900; color: #6B21A8; margin-bottom: 8px;">Masalah: Tanaman di pot tampak layu dan kering</h4>
                  <p style="font-weight: 800; color: #0F172A; margin-bottom: 6px;">Langkah Solusi:</p>
                  <ol style="margin-left: 20px; color: #475569; font-size: 15px; line-height: 1.6;">
                    <li>Ambil gayung atau alat penyiram tanaman.</li>
                    <li>Isi dengan air bersih secukupnya.</li>
                    <li>Siramkan ke tanah di sekitar akar tanaman secara perlahan.</li>
                    <li>Letakkan pot di tempat yang terkena sinar matahari pagi.</li>
                  </ol>
               </div>
            </div>

            <!-- Solusi 2 -->
            <div style="display: flex; gap: 20px; align-items: flex-start; background: #FAF5FF; padding: 24px; border-radius: 28px; border: 2px solid #E9D5FF;">
               <span style="font-size: 50px;">📚</span>
               <div>
                  <h4 style="font-size: 20px; font-weight: 900; color: #6B21A8; margin-bottom: 8px;">Masalah: Buku pelajaran tumpah ketetesan air</h4>
                  <p style="font-weight: 800; color: #0F172A; margin-bottom: 6px;">Langkah Solusi:</p>
                  <ol style="margin-left: 20px; color: #475569; font-size: 15px; line-height: 1.6;">
                    <li>Segera ambil tisu kering atau kain lap bersih.</li>
                    <li>Serap air di halaman buku secara hati-hati (jangan digosok keras).</li>
                    <li>Buka halaman buku yang basah dan letakkan di dekat kipas angin atau udara terbuka hingga kering.</li>
                  </ol>
               </div>
            </div>

            <!-- Solusi 3 -->
            <div style="display: flex; gap: 20px; align-items: flex-start; background: #FAF5FF; padding: 24px; border-radius: 28px; border: 2px solid #E9D5FF;">
               <span style="font-size: 50px;">🧸</span>
               <div>
                  <h4 style="font-size: 20px; font-weight: 900; color: #6B21A8; margin-bottom: 8px;">Masalah: Mainan berserakan di lantai kamar</h4>
                  <p style="font-weight: 800; color: #0F172A; margin-bottom: 6px;">Langkah Solusi:</p>
                  <ol style="margin-left: 20px; color: #475569; font-size: 15px; line-height: 1.6;">
                    <li>Siapkan kotak penyimpanan mainan.</li>
                    <li>Kumpulkan mainan dari sudut lantai satu per satu.</li>
                    <li>Masukkan mainan ke dalam kotak dengan rapi.</li>
                    <li>Tutup kotak dan simpan kembali ke rak kamar.</li>
                  </ol>
               </div>
            </div>
          </div>
        </div>
      `;
    }
    return '';
  }

  static checkMengamati(ans) {
    const fb = document.getElementById('mengamati-feedback');
    if (!fb) return;
    if (ans === 'berurutan') {
      fb.style.color = '#15803D';
      fb.innerHTML = '🎉 TEPAT SEKALI! Kegiatan persiapan sekolah harus berurutan. Jika kamu berangkat sekolah dulu baru mandi di jalan, pasti lucu sekali!';
      ThemeManager.playSound('correct');
      StorageManager.addXP(20);
    } else {
      fb.style.color = '#DC2626';
      fb.innerHTML = '😅 Wah, coba bayangkan jika kamu pakai seragam dulu baru mandi air, seragammu basah semua! Jadi harus berurutan ya.';
      ThemeManager.playSound('wrong');
    }
  }

  static getPrevNextButtons() {
    const tabs = ['mengamati', 'materi1', 'materi2', 'materi3'];
    const idx = tabs.indexOf(this.currentTab);

    let prevBtn = idx > 0 ? `
      <button class="btn-secondary" onclick="MaterialManager.switchSection('${tabs[idx - 1]}')">
        ⬅ Sebelumnya
      </button>
    ` : '<div></div>';

    let nextBtn = '';
    if (idx < tabs.length - 1) {
      nextBtn = `
        <button class="btn-primary" onclick="MaterialManager.switchSection('${tabs[idx + 1]}')">
          Selanjutnya ➡
        </button>
      `;
    } else {
      nextBtn = `
        <button class="btn-success" style="font-size: 16px;" onclick="MaterialManager.finishAllMaterial()">
          ✔ SAYA SUDAH PAHAM SEMUA MATERI!
        </button>
      `;
    }

    return prevBtn + nextBtn;
  }

  static finishAllMaterial() {
    StorageManager.set('materiSelesai', true);
    StorageManager.addXP(100);
    StorageManager.addBintang(3);
    ThemeManager.playSound('win');
    ConfettiEngine.launch();

    const container = document.getElementById('materi-content-area');
    if (container) {
      const alert = document.createElement('div');
      alert.style.background = '#DCFCE7';
      alert.style.border = '3px solid #22C55E';
      alert.style.padding = '24px';
      alert.style.borderRadius = '24px';
      alert.style.textAlign = 'center';
      alert.style.marginTop = '24px';
      alert.innerHTML = `
        <h4 style="color:#15803D; font-size: 22px; font-weight:900;">🎉 SELAMAT! MATERI SELESAI</h4>
        <p style="color:#166534; font-size:16px; margin: 8px 0 16px;">Kamu menduduki peringkat teratas dalam teori algoritma!</p>
        <button class="btn-primary" onclick="NavigationManager.switchTab('game')">
           LANJUT KE ARENA GAME 🎮🚀
        </button>
      `;
      container.prepend(alert);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    StorageManager.checkAllCompletion();
  }
}
