/**
 * ==========================================================================
 * 🥈 DETEKTIF ALGORITMA - QUIZ MODULE (Dashboard Latihan - 10 Questions)
 * ==========================================================================
 */

const QUIZ_QUESTIONS = [
  { q: "Apa arti dari kata 'Algoritma' sederhana?", opts: ["A. Mainan robot komputer", "B. Urutan langkah-langkah yang teratur untuk menyelesaikan pekerjaan", "C. Acak-acakan tanpa aturan"], ans: 1 },
  { q: "Mengapa kita perlu mengikuti urutan langkah yang benar saat melakukan pekerjaan?", opts: ["A. Agar pekerjaan berhasil dengan rapi dan menghindari kesalahan", "B. Agar pekerjaan semakin berantakan", "C. Agar kita dihukum guru"], ans: 0 },
  { q: "Saat menggosok gigi, setelah meletakkan pasta gigi di sikat, apa langkah berikutnya?", opts: ["A. Langsung tidur", "B. Menggosok permukaan gigi secara merata", "C. Membuang sikat ke tempat sampah"], ans: 1 },
  { q: "Luna memakai sepatu terlebih dahulu, baru kemudian memakai kaus kaki di luar sepatu. Apakah urutan Luna benar?", opts: ["A. Benar sekali", "B. Sangat tepat", "C. Salah, seharusnya kaus kaki dulu baru sepatu"], ans: 2 },
  { q: "Jika tanaman bunga di pot layu karena kekeringan, solusi yang tepat adalah...", opts: ["A. Menyiram tanaman dengan air secukupnya", "B. Menaruh pot di dalam lemari baju", "C. Membuang tanaman ke selokan"], ans: 0 },
  { q: "Robo menerima perintah gerak: Maju ➔ Maju ➔ Belok Kanan. Berapa kali Robo melangkah maju?", opts: ["A. 1 kali", "B. 2 kali", "C. 3 kali"], ans: 1 },
  { q: "Saat mencuci tangan, setelah membasahi tangan dengan air, langkah selanjutnya adalah...", opts: ["A. Langsung dikeringkan pakai baju", "B. Memberikan sabun dan menggosok sela jari", "C. Bermain tanah lumpur"], ans: 1 },
  { q: "Jika ada pekerjaan yang besar, sebaiknya kita membaginya menjadi...", opts: [ "A. Langkah kecil yang mudah dilakukan", "B. Hal yang lebih sulit", "C. Mainan yang banyak" ], ans: 0 },
  { q: "Benda mana yang bisa mengikuti perintah?", opts: [ "A. Batu", "B. Komputer dan robot", "C. Sendok" ], ans: 1 },
  { q: "Saat menanam biji bunga, setelah mengisi pot dengan tanah, langkah selanjutnya adalah...", opts: ["A. Menyiram pot dengan minyak tanah", "B. Meletakkan biji bunga di tengah tanah", "C. Memecahkan pot"], ans: 1 },
];

const TOTAL_QUESTIONS = QUIZ_QUESTIONS.length;

class QuizManager {
  static currentQ = 0;
  static answers = new Array(TOTAL_QUESTIONS).fill(-1);
  static timerSeconds = 0;
  static timerInterval = null;
  static isFinished = false;

  static startQuiz() {
    this.currentQ = 0;
    this.answers = new Array(TOTAL_QUESTIONS).fill(-1);
    this.timerSeconds = 0;
    this.isFinished = false;

    if (this.timerInterval) clearInterval(this.timerInterval);

    this.timerInterval = setInterval(() => {
      if (!this.isFinished) {
        this.timerSeconds++;
        const el = document.getElementById('quiz-timer-display');
        if (el) el.innerText = this.formatTime(this.timerSeconds);
      }
    }, 1000);

    this.renderQuestion();
  }

  static formatTime(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  static selectOption(optIdx) {
    if (this.isFinished) return;

    this.answers[this.currentQ] = optIdx;
    ThemeManager.playSound('click');
    this.renderQuestion();
  }

  static renderQuestion() {
    const container = document.getElementById('latihan-content-area');
    if (!container) return;

    if (this.currentQ < 0) this.currentQ = 0;
    if (this.currentQ >= TOTAL_QUESTIONS) this.currentQ = TOTAL_QUESTIONS - 1;

    const q = QUIZ_QUESTIONS[this.currentQ];
    const userAns = this.answers[this.currentQ];
    const answeredCount = this.answers.filter(a => a !== -1).length;
    const progPercent = (answeredCount / TOTAL_QUESTIONS) * 100;

    let optsHTML = '';

    q.opts.forEach((txt, i) => {
      const isSel = userAns === i;

      optsHTML += `
        <button class="drag-item" 
          style="width:100%; text-align:left; border: 3px solid ${isSel ? '#3B82F6' : '#CBD5E1'}; background: ${isSel ? '#EFF6FF' : '#FFF'}; color: ${isSel ? '#1D4ED8' : '#1E293B'}; padding: 18px 24px;" 
          onclick="QuizManager.selectOption(${i})">
          <span style="font-size:20px;">${isSel ? '🔘' : '⚪'}</span>
          <span style="font-size:16px; font-weight:800; flex:1;">${txt}</span>
        </button>
      `;
    });

    let navBar = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 32px; padding-top: 24px; border-top: 2px solid #E2E8F0;">
        ${this.currentQ > 0 ? `
          <button class="btn-secondary" onclick="QuizManager.currentQ--; QuizManager.renderQuestion();">
            ⬅ Sebelumnya
          </button>
        ` : '<div></div>'}
        
        ${this.currentQ < TOTAL_QUESTIONS - 1 ? `
          <button class="btn-primary" onclick="QuizManager.currentQ++; QuizManager.renderQuestion();">
            Selanjutnya ➡
          </button>
        ` : `
          <button class="btn-success" style="font-size: 18px; padding: 16px 36px;" onclick="QuizManager.submitQuiz()">
            ✔ KUMPULKAN JAWABAN LATIHAN
          </button>
        `}
      </div>
    `;

    container.innerHTML = `
      <div style="max-width: 800px; margin: 0 auto;">
        <div style="background: #FFF; padding: 20px 28px; border-radius: 24px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; box-shadow: 0 4px 12px rgba(0,0,0,0.04); border: 1px solid #E2E8F0;">
          
          <div style="display: flex; align-items: center; gap: 12px;">
            <span style="font-size: 24px;">⏱️</span>
            <span style="font-weight: 900; font-size: 18px; color: #1E3A8A;" id="quiz-timer-display">${this.formatTime(this.timerSeconds)}</span>
          </div>
           
          <div style="flex: 1; max-width: 300px; margin: 0 20px;">
            <div style="display:flex; justify-content:space-between; font-size:12px; font-weight:800; color:#64748B; margin-bottom:6px;">
              <span>Terjawab ${answeredCount} / ${TOTAL_QUESTIONS}</span>
              <span>${Math.round(progPercent)}%</span>
            </div>

            <div class="card-progress-pill">
              <div class="card-progress-fill" style="width:${progPercent}%; background:#A855F7;"></div>
            </div>
          </div>

          <span class="hero-tag" style="background:#A855F7;">
            Soal ${this.currentQ + 1} / ${TOTAL_QUESTIONS}
          </span>
        </div>

        <div style="background: #FFF; padding: 40px; border-radius: 36px; box-shadow: 0 12px 30px rgba(0,0,0,0.06);">
          <h3 style="font-size: 22px; font-weight: 900; color: #0F172A; line-height: 1.5; margin-bottom: 28px;">
            ${this.currentQ + 1}. ${q.q}
          </h3>

          <div style="display: flex; flex-direction: column; gap: 14px;">
            ${optsHTML}
          </div>

          ${navBar}
        </div>
      </div>
    `;
  }

  static submitQuiz() {
    const unans = this.answers.filter(a => a === -1).length;

    if (unans > 0) {
      window.showConfirmationModal(
        "📝 Soal Belum Selesai",
        `Kamu masih memiliki ${unans} soal yang belum dijawab! Apakah yakin ingin mengumpulkan jawabanmu sekarang?`,
        "Ya, Kumpulkan",
        "Batal",
        () => this.finalizeQuiz()
      );
      return;
    }

    this.finalizeQuiz();
  }

  static finalizeQuiz() {
    this.isFinished = true;

    if (this.timerInterval) clearInterval(this.timerInterval);

    let correctCount = 0;

    this.answers.forEach((ans, idx) => {
      if (ans === QUIZ_QUESTIONS[idx].ans) correctCount++;
    });

    const wrongCount = TOTAL_QUESTIONS - correctCount;
    const finalScore = Math.round((correctCount / TOTAL_QUESTIONS) * 100);

    StorageManager.set('latihanSelesai', true);
    StorageManager.set('latihanSkor', finalScore);
    StorageManager.addXP(finalScore * 2);

    let kategori = "Perlu Bimbingan";
    let color = "#EF4444";

    if (finalScore >= 90) {
      kategori = "Istimewa 🌟";
      color = "#A855F7";
    } else if (finalScore >= 80) {
      kategori = "Sangat Baik ⭐";
      color = "#3B82F6";
    } else if (finalScore >= 60) {
      kategori = "Baik 👍";
      color = "#22C55E";
    }

    ThemeManager.playSound('win');
    ConfettiEngine.launch();

    const container = document.getElementById('latihan-content-area');

    if (container) {
      container.innerHTML = `
        <div style="text-align: center; max-width: 650px; margin: 20px auto; background: #FFF; padding: 48px 36px; border-radius: 36px; box-shadow: 0 20px 40px rgba(0,0,0,0.08);">
          
          <div style="font-size: 80px; margin-bottom: 16px;">🎓</div>

          <h2 style="font-size: 32px; font-weight: 900; color: #1E293B; margin-bottom: 8px;">
            EVALUASI SELESAI!
          </h2>

          <p style="color: #64748B; font-size: 15px; margin-bottom: 28px;">
            Waktu pengerjaanmu: ${this.formatTime(this.timerSeconds)}
          </p>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 32px;">
            
            <div style="background: #F8FAFC; padding: 24px; border-radius: 24px; border: 2px solid #E2E8F0;">
              <span style="font-size: 13px; font-weight: 800; color: #64748B; display: block;">
                SKOR LATIHAN
              </span>
              <span style="font-size: 42px; font-weight: 900; color: #0F172A;">
                ${finalScore}
              </span>
            </div>

            <div style="background: #F8FAFC; padding: 24px; border-radius: 24px; border: 2px solid #E2E8F0;">
              <span style="font-size: 13px; font-weight: 800; color: #64748B; display: block;">
                KATEGORI PREDIKAT
              </span>
              <span style="font-size: 22px; font-weight: 900; color: ${color}; margin-top: 8px; display: block;">
                ${kategori}
              </span>
            </div>

          </div>

          <div style="background: #FEF3C7; border: 2px solid #FCD34D; padding: 20px; border-radius: 20px; margin-bottom: 32px; text-align: left;">
            <span style="font-weight:900; color:#B45309;">
              📊 Hasil Jawaban Kamu:
            </span>
            <p style="color:#78350F; font-size:14px; margin-top:4px;">
              Benar: ${correctCount} Soal • Salah: ${wrongCount} Soal
            </p>
          </div>

          <div style="display: flex; gap: 16px;">
            <button class="btn-secondary" style="flex:1;" onclick="QuizManager.startQuiz()">
              COBA LAGI 🔄
            </button>

            <button class="btn-primary" style="flex:2; font-size:18px;" onclick="NavigationManager.switchTab('koleksi-badge')">
              LIHAT BADGE SAYA ⭐
            </button>
          </div>

        </div>
      `;
    }

    StorageManager.checkAllCompletion();
  }
}