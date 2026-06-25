/**
 * ============================================================================
 * 🥈 DETEKTIF ALGORITMA - GABUNGAN 5 GAME
 * File: game.js
 * Fitur:
 * - 5 game digabung dalam satu file.
 * - Tombol "Kembali ke Dashboard" diganti menjadi "⬅ Sebelumnya".
 * - Tombol sebelumnya akan membuka game/level sebelumnya yang anak kerjakan.
 * - Kalau belum ada sebelumnya, tombol akan mengulang game saat ini.
 * - Area game otomatis dibuat agar tidak kosong.
 * ============================================================================
 */

/* ============================================================================
   HELPER AMAN
============================================================================ */

function safePlaySound(type = 'click') {
  if (
    typeof ThemeManager !== 'undefined' &&
    ThemeManager &&
    typeof ThemeManager.playSound === 'function'
  ) {
    ThemeManager.playSound(type);
  }
}

function safeShowModal(title, message) {
  if (typeof window.showCustomModal === 'function') {
    window.showCustomModal(title, message);
    return;
  }

  alert(`${title}\n\n${message}`);
}

function safeMissionFail(message, retryAction) {
  if (
    typeof GameMainManager !== 'undefined' &&
    GameMainManager &&
    typeof GameMainManager.onMissionFail === 'function'
  ) {
    GameMainManager.onMissionFail(message, retryAction || '');
    return;
  }

  safeShowModal('Coba Lagi', message);
}

function safeMissionSuccess() {
  if (
    typeof GameMainManager !== 'undefined' &&
    GameMainManager &&
    typeof GameMainManager.onMissionSuccess === 'function'
  ) {
    GameMainManager.onMissionSuccess(GameMainManager.currentMissionIdx);
    return;
  }

  safeShowModal('Berhasil!', 'Jawaban kamu benar.');
}

/* ============================================================================
   AREA GAME OTOMATIS
   Ini penting supaya tampilan tidak kosong.
============================================================================ */

function getGameMountPoint() {
  return (
    document.getElementById('game-content-root') ||
    document.getElementById('game-area') ||
    document.getElementById('game-container') ||
    document.querySelector('main') ||
    document.querySelector('.main-content') ||
    document.querySelector('.dashboard-content') ||
    document.body
  );
}

function ensureGameAreas(activeAreaId) {
  let root = document.getElementById('game-content-root');

  if (!root) {
    root = document.createElement('div');
    root.id = 'game-content-root';
    root.style.maxWidth = '1000px';
    root.style.margin = '32px auto';
    root.style.padding = '0 20px';

    const mount = getGameMountPoint();
    mount.appendChild(root);
  }

  const areaIds = [
    'game1-content-area',
    'game2-content-area',
    'game3-content-area',
    'game4-content-area',
    'game5-content-area'
  ];

  areaIds.forEach(function (id) {
    let area = document.getElementById(id);

    if (!area) {
      area = document.createElement('div');
      area.id = id;
      root.appendChild(area);
    }

    area.style.display = id === activeAreaId ? 'block' : 'none';
  });
}

/* ============================================================================
   NAVIGASI SEBELUMNYA
============================================================================ */

const GameNavigation = {
  history: [],
  current: null,
  isRestoring: false,
  maxHistory: 50,

  record(gameKey, levelIdx) {
    const missionIdx =
      typeof GameMainManager !== 'undefined' &&
      Number.isInteger(GameMainManager.currentMissionIdx)
        ? GameMainManager.currentMissionIdx
        : null;

    const next = {
      gameKey,
      levelIdx,
      missionIdx
    };

    if (this.isRestoring) {
      this.current = next;
      return;
    }

    const sameCurrent =
      this.current &&
      this.current.gameKey === next.gameKey &&
      this.current.levelIdx === next.levelIdx &&
      this.current.missionIdx === next.missionIdx;

    if (this.current && !sameCurrent) {
      this.history.push(this.current);

      if (this.history.length > this.maxHistory) {
        this.history.shift();
      }
    }

    this.current = next;
  },

  goPrevious() {
    const target = this.history.length > 0 ? this.history.pop() : this.current;

    if (!target) {
      safeShowModal('Belum Ada Game Sebelumnya', 'Kamu belum memainkan game sebelumnya.');
      return;
    }

    this.isRestoring = true;

    try {
      this.openSnapshot(target);
    } finally {
      this.isRestoring = false;
    }
  },

  openSnapshot(snapshot) {
    if (
      typeof GameMainManager !== 'undefined' &&
      snapshot.missionIdx !== null &&
      snapshot.missionIdx !== undefined
    ) {
      GameMainManager.currentMissionIdx = snapshot.missionIdx;
    }

    if (snapshot.gameKey === 'game1') Game1Engine.startLevel(snapshot.levelIdx);
    else if (snapshot.gameKey === 'game2') Game2Engine.startLevel(snapshot.levelIdx);
    else if (snapshot.gameKey === 'game3') Game3Engine.startLevel(snapshot.levelIdx);
    else if (snapshot.gameKey === 'game4') Game4Engine.startLevel(snapshot.levelIdx);
    else if (snapshot.gameKey === 'game5') Game5Engine.startLevel(snapshot.levelIdx);
  },

  getMissionText(fallbackNumber) {
    const missionNumber =
      typeof GameMainManager !== 'undefined' &&
      Number.isInteger(GameMainManager.currentMissionIdx)
        ? GameMainManager.currentMissionIdx + 1
        : fallbackNumber;

    return `Misi ${missionNumber} / 10`;
  }
};

window.GameNavigation = GameNavigation;

function previousButtonHTML() {
  return `
    <button
      type="button"
      class="btn-secondary game-prev-btn"
      data-action="previous-game"
      onclick="GameNavigation.goPrevious()"
      style="position:relative; z-index:99999; pointer-events:auto; cursor:pointer;"
    >
      ⬅ Sebelumnya
    </button>
  `;
}

/* Listener tambahan supaya tombol tetap bisa diklik walaupun onclick bermasalah */
document.addEventListener(
  'click',
  function (e) {
    const btn = e.target.closest('.game-prev-btn, [data-action="previous-game"]');
    if (!btn) return;

    e.preventDefault();
    e.stopPropagation();

    if (window.GameNavigation && typeof window.GameNavigation.goPrevious === 'function') {
      window.GameNavigation.goPrevious();
    }
  },
  true
);

/* ============================================================================
   GAME 1 - DETEKTIF KESALAHAN URUTAN
============================================================================ */

const GAME1_LEVELS = [
  {
  title: '🪁 Membuat Layang-Layang',

  icons: ['🎋', '🧵', '📄', '✂️'],

  stepImages: [
    'assets/images/game1/rangka.jpg',
    'assets/images/game1/ikat.png',
    'assets/images/game1/tempel.png',
    'assets/images/game1/gunting.png'
  ],

  steps: [
    '1. Siapkan rangka layang-layang',
    '2. Ikat rangka dengan benang agar kuat',
    '3. Tempel kertas pada rangka layang-layang',
    '4. Gunting semua benang pengikat sampai lepas'
  ],

  wrongIdx: 3
},
  {
    title: '🍱 Makan Bekal',

    icons: ['🧼', '🍱', '🗑️', '😋'],

    stepImages: [
      'assets/images/game1/cuci tangan.jpg',
      'assets/images/game1/buka bekal.jpg',
      'assets/images/game1/buang bekal.jpg',
      'assets/images/game1/makan bekal.jpg'
    ],

    steps: [
      '1. Cuci tangan sebelum makan',
      '2. Buka kotak bekal',
      '3. Buang bekal ke tempat sampah',
      '4. Makan bekal dengan tertib'
    ],

    wrongIdx: 2
  }
];

class Game1Engine {
  static currentLevel = 0;

  static renderLevelSelect() {
    if (typeof GameMainManager !== 'undefined') {
      GameMainManager.renderGameHub();
    }
  }

  static startLevel(idx) {
    this.currentLevel = idx;

    ensureGameAreas('game1-content-area');
    GameNavigation.record('game1', idx);

    const container = document.getElementById('game1-content-area');
    if (!container) return;

    const lvl = GAME1_LEVELS[idx];
    if (!lvl) return;

    const stepCards = lvl.steps
      .map(function (step, sIdx) {
        return `
          <div
            class="drag-item"
            style="
              cursor:pointer;
              transition:all .2s;
              display:flex;
              align-items:center;
              gap:16px;
              padding:16px 20px;
            "
            onmouseover="
              this.style.borderColor='#3B82F6';
              this.style.transform='scale(1.02)';
              this.style.background='#EFF6FF';
            "
            onmouseout="
              this.style.borderColor='#CBD5E1';
              this.style.transform='none';
              this.style.background='#FFF';
            "
            onclick="Game1Engine.checkAnswer(${sIdx})"
          >
            ${Game1Engine.getStepVisual(lvl, sIdx)}

            <span style="
              flex:1;
              font-size:18px;
              font-weight:800;
              color:#1E293B;
              line-height:1.4;
            ">
              ${step}
            </span>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div style="max-width:650px; margin:0 auto;">
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:24px;
          gap:14px;
        ">
          ${previousButtonHTML()}

          <span class="hero-tag" style="background:#3B82F6;">
            ${GameNavigation.getMissionText(idx + 1)}
          </span>
        </div>

        <div style="
          background:#FFF;
          padding:32px;
          border-radius:32px;
          box-shadow:0 12px 30px rgba(0,0,0,.06);
          text-align:center;
        ">
          <h3 style="
            font-size:26px;
            font-weight:900;
            color:#1E293B;
            margin-bottom:8px;
          ">
            Kasus: ${lvl.title}
          </h3>

          <p style="
            color:#64748B;
            font-size:15px;
            margin-bottom:24px;
            line-height:1.5;
          ">
            Mana langkah yang keliru atau merusak urutan kegiatan di bawah ini?
          </p>

          <div style="
            display:flex;
            flex-direction:column;
            gap:14px;
            text-align:left;
          ">
            ${stepCards}
          </div>
        </div>
      </div>
    `;
  }

  static getStepVisual(lvl, idx) {
    const icon = lvl.icons && lvl.icons[idx] ? lvl.icons[idx] : '📦';
    const imgSrc = lvl.stepImages && lvl.stepImages[idx] ? lvl.stepImages[idx] : '';

    if (imgSrc) {
      return `
        <span style="
          background:#DBEAFE;
          min-width:62px;
          width:62px;
          height:62px;
          border-radius:18px;
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
          flex-shrink:0;
          border:1px solid #BFDBFE;
        ">
          <img
            src="${imgSrc}"
            alt="gambar langkah"
            style="
              width:54px;
              height:54px;
              object-fit:contain;
              display:block;
            "
            onerror="
              this.style.display='none';
              this.nextElementSibling.style.display='flex';
            "
          />

          <span style="
            display:none;
            font-size:36px;
            align-items:center;
            justify-content:center;
          ">
            ${icon}
          </span>
        </span>
      `;
    }

    return `
      <span style="
        font-size:38px;
        background:#DBEAFE;
        min-width:62px;
        width:62px;
        height:62px;
        border-radius:18px;
        display:flex;
        align-items:center;
        justify-content:center;
        flex-shrink:0;
        border:1px solid #BFDBFE;
      ">
        ${icon}
      </span>
    `;
  }

  static checkAnswer(chosenIdx) {
    const lvl = GAME1_LEVELS[this.currentLevel];

    if (chosenIdx === lvl.wrongIdx) {
      safeMissionSuccess();
    } else {
      safeMissionFail(
        `Langkah "${lvl.steps[chosenIdx]}" urutannya sudah wajar dan normal. Coba cari kegiatan yang letaknya salah atau aneh ya!`,
        `Game1Engine.startLevel(${this.currentLevel})`
      );
    }
  }

  static showGameOverModal() {
    const modal = document.createElement('div');
    modal.className = 'overlay-screen';
    modal.style.zIndex = '99999';

    modal.innerHTML = `
      <div class="modal-box" style="border:4px solid #EF4444; background:#FFF5F5;">
        <div style="font-size:64px;">💔</div>

        <h3 style="
          font-size:26px;
          font-weight:900;
          color:#991B1B;
          margin:12px 0;
        ">
          NYAWA DETEKTIF HABIS!
        </h3>

        <p style="
          color:#7F1D1D;
          font-size:15px;
          margin-bottom:24px;
        ">
          Jangan menyerah! Detektif Algo memberi kamu 3 Nyawa penuh kembali.
        </p>

        <button
          class="btn-primary"
          style="background:#EF4444; width:100%; font-size:18px;"
          onclick="
            StorageManager.restoreNyawa();
            this.closest('.overlay-screen').remove();
            Game1Engine.startLevel(${this.currentLevel});
          "
        >
          ISI ULANG NYAWA & MAIN LAGI ❤️🚀
        </button>
      </div>
    `;

    document.body.appendChild(modal);
  }
}

window.Game1Engine = Game1Engine;

/* ============================================================================
   GAME 2 - SUSUN URUTAN KARTU
============================================================================ */

const GAME2_LEVELS = [
  {
    id: 'tanam-bunga',
    title: '🌱 Menanam Bunga',
    cardIcons: {
      'Ambil pot kecil': '🪴',
      'Masukkan tanah ke pot': '🟫',
      'Tanam bibit bunga': '🌱',
      'Siram dengan air secukupnya': '💧'
    },

    cardImages: {
      'Ambil pot kecil': 'assets/images/game2/pot.jpg',
      'Masukkan tanah ke pot': 'assets/images/game2/pottanah.jpg',
      'Tanam bibit bunga': 'assets/images/game2/bibit.jpg',
      'Siram dengan air secukupnya': 'assets/images/game2/siram.jpg'
    },

    cards: [
      'Ambil pot kecil',
      'Masukkan tanah ke pot',
      'Tanam bibit bunga',
      'Siram dengan air secukupnya'
    ]
  },
  {
    id: 'susu',
    title: '🥛 Membuat Susu',
    cardIcons: {
      'Ambil gelas kosong': '🥛',
      'Masukkan bubuk susu': '🥄',
      'Tuang air hangat': '☕',
      'Aduk hingga rata': '🌀'
    },

    // GAMBAR UNTUK MISI MEMBUAT SUSU
    cardImages: {
      'Ambil gelas kosong': 'assets/images/game2/gelas kosong.jpg',
      'Masukkan bubuk susu': 'assets/images/game2/susu bubuk.jpg',
      'Tuang air hangat': 'assets/images/game2/tuang air panas.jpg',
      'Aduk hingga rata': 'assets/images/game2/susu diaduk.png'
    },

    cards: [
      'Ambil gelas kosong',
      'Masukkan bubuk susu',
      'Tuang air hangat',
      'Aduk hingga rata'
    ]
  }
];

class Game2Engine {
  static currentLevel = 0;
  static userOrder = [];

  static renderLevelSelect() {
    if (typeof GameMainManager !== 'undefined') {
      GameMainManager.renderGameHub();
    }
  }

  static startLevel(idx) {
    this.currentLevel = idx;

    ensureGameAreas('game2-content-area');
    GameNavigation.record('game2', idx);

    const lvl = GAME2_LEVELS[idx];
    if (!lvl) return;

    this.userOrder = [...lvl.cards].sort(() => Math.random() - 0.5);
    this.renderBoard();
  }

  static getCardVisual(lvl, card) {
    const icon = lvl.cardIcons && lvl.cardIcons[card] ? lvl.cardIcons[card] : '📦';
    const imgSrc = lvl.cardImages && lvl.cardImages[card] ? lvl.cardImages[card] : '';

    if (imgSrc) {
      return `
        <span style="
          background:#DCFCE7;
          min-width:58px;
          width:58px;
          height:58px;
          border-radius:16px;
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
          flex-shrink:0;
          border:1px solid #BBF7D0;
        ">
          <img
            src="${imgSrc}"
            alt="${card}"
            style="
              width:50px;
              height:50px;
              object-fit:contain;
              display:block;
            "
            onerror="
              this.style.display='none';
              this.nextElementSibling.style.display='flex';
            "
          />
          <span style="
            display:none;
            font-size:34px;
            align-items:center;
            justify-content:center;
          ">
            ${icon}
          </span>
        </span>
      `;
    }

    return `
      <span style="
        font-size:34px;
        background:#DCFCE7;
        min-width:58px;
        width:58px;
        height:58px;
        border-radius:16px;
        display:flex;
        align-items:center;
        justify-content:center;
        flex-shrink:0;
        border:1px solid #BBF7D0;
      ">
        ${icon}
      </span>
    `;
  }

  static renderBoard() {
    ensureGameAreas('game2-content-area');

    const container = document.getElementById('game2-content-area');
    if (!container) return;

    const lvl = GAME2_LEVELS[this.currentLevel];
    if (!lvl) return;

    const items = this.userOrder
      .map((card, i) => {
        return `
          <div class="drag-item" style="
            justify-content:space-between;
            display:flex;
            align-items:center;
            padding:14px 20px;
            gap:14px;
          ">
            <div style="
              display:flex;
              align-items:center;
              gap:16px;
              min-width:0;
            ">
              <span style="
                background:#22C55E;
                color:white;
                font-weight:900;
                min-width:36px;
                width:36px;
                height:36px;
                border-radius:10px;
                display:flex;
                align-items:center;
                justify-content:center;
                font-size:18px;
                flex-shrink:0;
              ">
                ${i + 1}
              </span>

              ${Game2Engine.getCardVisual(lvl, card)}

              <span style="
                font-size:18px;
                font-weight:800;
                color:#0F172A;
                text-align:left;
                line-height:1.3;
              ">
                ${card}
              </span>
            </div>

            <div style="
              display:flex;
              gap:8px;
              flex-shrink:0;
            ">
              ${
                i > 0
                  ? `<button class="btn-secondary" style="padding:10px 14px; font-size:18px; background:#F1F5F9; cursor:pointer;" onclick="Game2Engine.moveItem(${i}, -1)">⬆</button>`
                  : `<span style="width:46px;"></span>`
              }
              ${
                i < this.userOrder.length - 1
                  ? `<button class="btn-secondary" style="padding:10px 14px; font-size:18px; background:#F1F5F9; cursor:pointer;" onclick="Game2Engine.moveItem(${i}, 1)">⬇</button>`
                  : `<span style="width:46px;"></span>`
              }
            </div>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div style="max-width:650px; margin:0 auto;">
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:20px;
          gap:14px;
        ">
          ${previousButtonHTML()}
          <span class="hero-tag" style="background:#22C55E;">
            ${GameNavigation.getMissionText(this.currentLevel + 1)}
          </span>
        </div>

        <div style="
          background:#FFF;
          padding:32px;
          border-radius:32px;
          box-shadow:0 12px 30px rgba(0,0,0,.06);
          text-align:center;
        ">
          <h3 style="
            font-size:26px;
            font-weight:900;
            color:#1E293B;
            margin-bottom:8px;
          ">
            Misi: ${lvl.title}
          </h3>

          <p style="
            color:#64748B;
            font-size:15px;
            margin-bottom:24px;
            line-height:1.5;
          ">
            Tekan tombol panah ⬆ dan ⬇ untuk mengurutkan langkah dari nomor 1 sampai 4!
          </p>

          <div class="drag-container" style="
            margin:0 0 28px 0;
            display:flex;
            flex-direction:column;
            gap:12px;
          ">
            ${items}
          </div>

          <button
            class="btn-primary"
            style="
              width:100%;
              font-size:18px;
              padding:16px;
              background:#22C55E;
              border-color:#16A34A;
            "
            onclick="Game2Engine.checkWin()"
          >
            ✔ CEK URUTAN KARTU SAYA
          </button>
        </div>
      </div>
    `;
  }

  static moveItem(idx, dir) {
    const target = idx + dir;

    if (target < 0 || target >= this.userOrder.length) return;

    const temp = this.userOrder[idx];
    this.userOrder[idx] = this.userOrder[target];
    this.userOrder[target] = temp;

    safePlaySound('click');
    this.renderBoard();
  }

  static checkWin() {
    const lvl = GAME2_LEVELS[this.currentLevel];
    const isCorrect = this.userOrder.every((val, index) => val === lvl.cards[index]);

    if (isCorrect) {
      safeMissionSuccess();
    } else {
      safeMissionFail(
        'Urutan kartu masih ada yang terbalik posisinya! Yuk perhatikan lagi nomor urut 1 sampai 4.',
        `Game2Engine.startLevel(${this.currentLevel})`
      );
    }
  }

  static showWinModal() {
    const modal = document.createElement('div');
    modal.className = 'overlay-screen';
    modal.style.zIndex = '99999';

    modal.innerHTML = `
      <div class="modal-box" style="border:4px solid #22C55E;">
        <div style="font-size:64px;">🌟</div>

        <h3 style="
          font-size:24px;
          font-weight:900;
          color:#15803D;
          margin:12px 0;
        ">
          URUTAN LANGKAH SEMPURNA!
        </h3>

        <p style="
          color:#475569;
          font-size:15px;
          margin-bottom:24px;
        ">
          Kamu berhasil menyusun algoritma dengan runtut dan rapi.
        </p>

        <button
          class="btn-primary game-prev-btn"
          data-action="previous-game"
          style="
            width:100%;
            font-size:18px;
            position:relative;
            z-index:99999;
            pointer-events:auto;
            cursor:pointer;
          "
          onclick="this.closest('.overlay-screen').remove(); GameNavigation.goPrevious();"
        >
          ⬅ SEBELUMNYA
        </button>
      </div>
    `;

    document.body.appendChild(modal);
  }
}

window.Game2Engine = Game2Engine;

/* ============================================================================
   GAME 3 - ROBOT GRID 5X5
============================================================================ */

const GAME3_ROBOT_IMAGE = 'assets/images/robot.png';

const GAME3_LEVELS = [
  {
    start: [0, 2],
    goal: [4, 2],
    obs: [
      [2, 1],
      [2, 3]
    ]
  },
  {
    start: [0, 0],
    goal: [3, 3],
    obs: [
      [1, 1],
      [2, 2]
    ]
  }
];

class Game3Engine {
  static currentLevel = 0;
  static roboPos = [0, 0];
  static commands = [];
  static isRunning = false;

  static renderLevelSelect() {
    if (typeof GameMainManager !== 'undefined') {
      GameMainManager.renderGameHub();
    }
  }

  static startLevel(idx) {
    this.currentLevel = idx;

    ensureGameAreas('game3-content-area');
    GameNavigation.record('game3', idx);

    const lvl = GAME3_LEVELS[idx];
    if (!lvl) return;

    this.roboPos = [...lvl.start];
    this.commands = [];
    this.isRunning = false;

    this.renderBoard();
  }

  static getRobotHTML() {
    return `
      <span style="
        width:52px;
        height:52px;
        display:flex;
        align-items:center;
        justify-content:center;
        animation: robotFloat 1.4s ease-in-out infinite;
      ">
        <img
          src="${GAME3_ROBOT_IMAGE}"
          alt="Robot"
          style="
            width:48px;
            height:48px;
            object-fit:contain;
            display:block;
            filter: drop-shadow(0 4px 6px rgba(15, 23, 42, 0.22));
          "
          onerror="
            this.style.display='none';
            this.nextElementSibling.style.display='flex';
          "
        />

        <span style="
          display:none;
          font-size:40px;
          align-items:center;
          justify-content:center;
        ">
          🤖
        </span>
      </span>
    `;
  }

  static addCmd(cmd) {
    if (this.isRunning || this.commands.length >= 12) return;

    this.commands.push(cmd);
    safePlaySound('click');
    this.renderCommandList();
  }

  static removeLastCmd() {
    if (this.isRunning || this.commands.length === 0) return;

    this.commands.pop();
    safePlaySound('click');
    this.renderCommandList();
  }

  static renderBoard() {
    ensureGameAreas('game3-content-area');

    const container = document.getElementById('game3-content-area');
    if (!container) return;

    const lvl = GAME3_LEVELS[this.currentLevel];
    if (!lvl) return;

    let cells = '';

    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 5; x++) {
        let content = '';

        if (this.roboPos[0] === x && this.roboPos[1] === y) {
          content = Game3Engine.getRobotHTML();
        } else if (lvl.goal[0] === x && lvl.goal[1] === y) {
          content = '🏁';
        } else if (lvl.obs.some((o) => o[0] === x && o[1] === y)) {
          content = '🪨';
        }

        cells += `
          <div 
            class="grid-cell" 
            id="cell_${x}_${y}"
            style="
              display:flex;
              align-items:center;
              justify-content:center;
              overflow:hidden;
            "
          >
            ${content}
          </div>
        `;
      }
    }

    container.innerHTML = `
      <style>
        @keyframes robotFloat {
          0% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
          100% {
            transform: translateY(0);
          }
        }

        .grid-cell img {
          pointer-events: none;
          user-select: none;
        }
      </style>

      <div style="max-width:650px; margin:0 auto; text-align:center;">
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:16px;
          gap:14px;
        ">
          ${previousButtonHTML()}

          <span class="hero-tag" style="background:#4F46E5;">
            ${GameNavigation.getMissionText(this.currentLevel + 1)}
          </span>
        </div>

        <div class="grid-board-5x5">
          ${cells}
        </div>

        <div style="
          background:#FFF;
          padding:24px;
          border-radius:28px;
          margin-top:20px;
          box-shadow:0 10px 25px rgba(0,0,0,.05);
        ">
          <h4 style="font-weight:900; color:#1E293B; margin-bottom:12px;">
            🎮 Beri Perintah Gerak Robot
          </h4>

          <p style="
            color:#64748B;
            font-size:14px;
            font-weight:700;
            margin-bottom:16px;
          ">
            Susun perintah agar robot sampai ke bendera tanpa menabrak batu.
            Maksimal 12 langkah.
          </p>

          <div class="command-bar">
            <button class="cmd-btn" onclick="Game3Engine.addCmd('up')">
              ⬆ Atas
            </button>

            <button class="cmd-btn" onclick="Game3Engine.addCmd('down')">
              ⬇ Bawah
            </button>

            <button class="cmd-btn" onclick="Game3Engine.addCmd('left')">
              ⬅ Kiri
            </button>

            <button class="cmd-btn" onclick="Game3Engine.addCmd('right')">
              ➡ Kanan
            </button>

            <button
              class="cmd-btn"
              style="
                border-color:#EF4444;
                color:#DC2626;
                box-shadow:0 4px 0 #DC2626;
              "
              onclick="Game3Engine.removeLastCmd()"
            >
              🔙 Hapus
            </button>
          </div>

          <div
            id="cmd-preview-box"
            style="
              min-height:50px;
              background:#F1F5F9;
              border-radius:16px;
              padding:12px;
              display:flex;
              gap:8px;
              justify-content:center;
              align-items:center;
              flex-wrap:wrap;
              margin-bottom:20px;
            "
          >
            <span style="color:#94A3B8; font-size:13px;">
              Belum ada instruksi. Klik tombol arah di atas!
            </span>
          </div>

          <button
            class="btn-success"
            style="
              width:100%;
              font-size:18px;
              padding:16px;
            "
            onclick="Game3Engine.runProgram()"
          >
            ▶ JALANKAN PROGRAM ROBOT 🚀
          </button>
        </div>
      </div>
    `;
  }

  static renderCommandList() {
    const box = document.getElementById('cmd-preview-box');
    if (!box) return;

    if (this.commands.length === 0) {
      box.innerHTML = `
        <span style="color:#94A3B8; font-size:13px;">
          Belum ada instruksi. Klik tombol arah di atas!
        </span>
      `;
      return;
    }

    const icons = {
      up: '⬆',
      down: '⬇',
      left: '⬅',
      right: '➡'
    };

    box.innerHTML = this.commands
      .map(function (cmd) {
        return `
          <span style="
            background:#FFF;
            border:2px solid #3B82F6;
            color:#1D4ED8;
            font-size:20px;
            width:36px;
            height:36px;
            border-radius:10px;
            display:flex;
            align-items:center;
            justify-content:center;
            font-weight:bold;
          ">
            ${icons[cmd]}
          </span>
        `;
      })
      .join('');
  }

  static runProgram() {
    if (this.isRunning || this.commands.length === 0) return;

    this.isRunning = true;

    const lvl = GAME3_LEVELS[this.currentLevel];
    let step = 0;

    const interval = setInterval(() => {
      if (step >= this.commands.length) {
        clearInterval(interval);
        this.isRunning = false;
        this.checkFinalState();
        return;
      }

      const cmd = this.commands[step];

      let nx = this.roboPos[0];
      let ny = this.roboPos[1];

      if (cmd === 'up') ny--;
      else if (cmd === 'down') ny++;
      else if (cmd === 'left') nx--;
      else if (cmd === 'right') nx++;

      if (nx < 0 || nx > 4 || ny < 0 || ny > 4) {
        clearInterval(interval);
        this.isRunning = false;

        safeMissionFail(
          '💥 Robot menabrak pagar batas grid! Perhatikan arah langkahmu.',
          `Game3Engine.startLevel(${this.currentLevel})`
        );
        return;
      }

      if (lvl.obs.some((o) => o[0] === nx && o[1] === ny)) {
        clearInterval(interval);
        this.isRunning = false;

        safeMissionFail(
          '💥 Robot menabrak batu rintangan! Coba belok ke jalur yang aman.',
          `Game3Engine.startLevel(${this.currentLevel})`
        );
        return;
      }

      const oldCell = document.getElementById(`cell_${this.roboPos[0]}_${this.roboPos[1]}`);
      if (oldCell) oldCell.innerHTML = '';

      this.roboPos = [nx, ny];

      const newCell = document.getElementById(`cell_${nx}_${ny}`);
      if (newCell) {
        newCell.innerHTML = Game3Engine.getRobotHTML();
        safePlaySound('click');
      }

      step++;
    }, 450);
  }

  static checkFinalState() {
    const lvl = GAME3_LEVELS[this.currentLevel];

    if (this.roboPos[0] === lvl.goal[0] && this.roboPos[1] === lvl.goal[1]) {
      safeMissionSuccess();
    } else {
      safeMissionFail(
        '😅 Program selesai dijalankan tetapi robot belum sampai di Bendera XP. Ayo coba susun lagi!',
        `Game3Engine.startLevel(${this.currentLevel})`
      );
    }
  }
}

window.Game3Engine = Game3Engine;

/* ============================================================================
   GAME 4 - PUZZLE URUTAN GAMBAR
============================================================================ */

const GAME4_TOPICS = [
  {
    id: 'gigi',
    title: 'Menggosok Gigi',
    imgs: [
      {
        id: 1,
        icon: '🪥',
        desc: 'Siapkan sikat',
        image: 'assets/images/game4/siapkan sikat gigi.jpg'
      },
      {
        id: 2,
        icon: '🧴',
        desc: 'Taruh odol',
        image: 'assets/images/game4/taruh odol.jpg'
      },
      {
        id: 3,
        icon: '😁',
        desc: 'Gosok gigi',
        image: 'assets/images/game4/gosok gigi.jpg'
      }
    ]
  },
  {
    id: 'cuci',
    title: 'Mencuci Tangan',
    imgs: [
      {
        id: 1,
        icon: '🚿',
        desc: 'Basahi air',
        image: 'assets/images/game1/cuci tangan.jpg'
      },
      {
        id: 2,
        icon: '🧼',
        desc: 'Beri sabun',
        image: 'assets/images/game4/sabun.jpg'
      },
      {
        id: 3,
        icon: '👐',
        desc: 'Gosok bersih',
        image: 'assets/images/game4/cucibersih.jpg'
      }
    ]
  },
  {
    id: 'susu',
    title: 'Membuat Susu',
    imgs: [
      {
        id: 1,
        icon: '🥛',
        desc: 'Ambil gelas',
        image: 'assets/img/game4/susu/ambil-gelas.png'
      },
      {
        id: 2,
        icon: '🥄',
        desc: 'Taruh bubuk',
        image: 'assets/img/game4/susu/taruh-bubuk.png'
      },
      {
        id: 3,
        icon: '☕',
        desc: 'Tuang & aduk',
        image: 'assets/img/game4/susu/tuang-aduk.png'
      }
    ]
  }
];

class Game4Engine {
  static currentTopic = 0;
  static slots = [null, null, null];
  static pool = [];

  static renderLevelSelect() {
    if (typeof GameMainManager !== 'undefined') {
      GameMainManager.renderGameHub();
    }
  }

  static startLevel(idx) {
    this.currentTopic = idx;

    ensureGameAreas('game4-content-area');
    GameNavigation.record('game4', idx);

    const top = GAME4_TOPICS[idx];
    if (!top) return;

    this.slots = [null, null, null];
    this.pool = [...top.imgs].sort(() => Math.random() - 0.5);

    this.renderBoard();
  }

  static getPuzzleVisual(item, size = 'large') {
    if (!item) return '';

    const imgSrc = item.image || '';
    const icon = item.icon || '🧩';

    const boxSize = size === 'small' ? 82 : 96;
    const imgSize = size === 'small' ? 72 : 84;
    const emojiSize = size === 'small' ? 46 : 54;

    if (imgSrc) {
      return `
        <span style="
          width:${boxSize}px;
          height:${boxSize}px;
          border-radius:22px;
          background:#EFF6FF;
          border:2px solid #BFDBFE;
          display:flex;
          align-items:center;
          justify-content:center;
          overflow:hidden;
          margin-top:8px;
        ">
          <img
            src="${imgSrc}"
            alt="${item.desc}"
            style="
              width:${imgSize}px;
              height:${imgSize}px;
              object-fit:contain;
              display:block;
            "
            onerror="
              this.style.display='none';
              this.nextElementSibling.style.display='flex';
            "
          />

          <span style="
            display:none;
            font-size:${emojiSize}px;
            align-items:center;
            justify-content:center;
          ">
            ${icon}
          </span>
        </span>
      `;
    }

    return `
      <span style="
        font-size:${emojiSize}px;
        width:${boxSize}px;
        height:${boxSize}px;
        border-radius:22px;
        background:#EFF6FF;
        border:2px solid #BFDBFE;
        display:flex;
        align-items:center;
        justify-content:center;
        margin-top:8px;
      ">
        ${icon}
      </span>
    `;
  }

  static renderBoard() {
    ensureGameAreas('game4-content-area');

    const container = document.getElementById('game4-content-area');
    if (!container) return;

    const top = GAME4_TOPICS[this.currentTopic];
    if (!top) return;

    const slotsHTML = this.slots
      .map(function (slot, idx) {
        return `
          <div
            style="
              min-height:180px;
              border:3px dashed ${slot ? '#22C55E' : '#CBD5E1'};
              border-radius:24px;
              background:${slot ? '#F0FDF4' : '#F8FAFC'};
              display:flex;
              flex-direction:column;
              align-items:center;
              justify-content:center;
              position:relative;
              cursor:pointer;
              padding:14px;
              transition:all .2s;
            "
            onmouseover="this.style.transform='scale(1.03)'"
            onmouseout="this.style.transform='none'"
            onclick="Game4Engine.removeFromSlot(${idx})"
          >
            <span style="
              position:absolute;
              top:10px;
              left:14px;
              font-size:14px;
              font-weight:900;
              color:${slot ? '#15803D' : '#94A3B8'};
              background:${slot ? '#DCFCE7' : '#FFFFFF'};
              padding:5px 10px;
              border-radius:999px;
            ">
              Ke-${idx + 1}
            </span>

            ${
              slot
                ? `
                  ${Game4Engine.getPuzzleVisual(slot, 'large')}

                  <span style="
                    font-size:14px;
                    font-weight:900;
                    color:#1E293B;
                    margin-top:10px;
                    text-align:center;
                    line-height:1.3;
                  ">
                    ${slot.desc}
                  </span>

                  <span style="
                    font-size:11px;
                    font-weight:800;
                    color:#15803D;
                    margin-top:4px;
                  ">
                    Klik untuk lepas
                  </span>
                `
                : `
                  <span style="
                    font-size:34px;
                    color:#CBD5E1;
                    margin-bottom:8px;
                  ">
                    ⬇️
                  </span>

                  <span style="
                    font-size:13px;
                    font-weight:800;
                    color:#94A3B8;
                  ">
                    Letakkan gambar
                  </span>
                `
            }
          </div>
        `;
      })
      .join('');

    const poolHTML = this.pool
      .map(function (item, pIdx) {
        return `
          <div
            style="
              padding:16px;
              background:#FFF;
              border:2px solid #3B82F6;
              border-radius:22px;
              display:flex;
              flex-direction:column;
              align-items:center;
              justify-content:center;
              cursor:pointer;
              box-shadow:0 6px 12px rgba(59,130,246,.15);
              transition:transform .2s, background .2s;
              min-height:150px;
            "
            onmouseover="
              this.style.transform='scale(1.06)';
              this.style.background='#EFF6FF';
            "
            onmouseout="
              this.style.transform='none';
              this.style.background='#FFF';
            "
            onclick="Game4Engine.putToSlot(${pIdx})"
          >
            ${Game4Engine.getPuzzleVisual(item, 'small')}

            <span style="
              font-size:14px;
              font-weight:900;
              color:#1D4ED8;
              margin-top:10px;
              text-align:center;
              line-height:1.3;
            ">
              ${item.desc}
            </span>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div style="max-width:740px; margin:0 auto; text-align:center;">
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:20px;
          gap:14px;
        ">
          ${previousButtonHTML()}

          <span class="hero-tag" style="background:#F97316;">
            ${GameNavigation.getMissionText(this.currentTopic + 1)}
          </span>
        </div>

        <div style="
          background:#FFF;
          padding:36px;
          border-radius:36px;
          box-shadow:0 12px 30px rgba(0,0,0,.06);
        ">
          <h3 style="
            font-size:26px;
            font-weight:900;
            color:#1E293B;
            margin-bottom:8px;
          ">
            Urutkan: ${top.title}
          </h3>

          <p style="
            color:#64748B;
            font-size:14px;
            margin-bottom:24px;
            line-height:1.5;
          ">
            Klik potongan gambar di bawah agar pindah ke kotak urutan 1, 2, dan 3!
          </p>

          <div style="
            display:grid;
            grid-template-columns:repeat(3, 1fr);
            gap:16px;
            margin-bottom:32px;
          ">
            ${slotsHTML}
          </div>

          <div style="
            background:#EFF6FF;
            padding:24px;
            border-radius:28px;
            margin-bottom:28px;
          ">
            <h4 style="
              font-size:14px;
              font-weight:900;
              color:#1E3A8A;
              margin-bottom:14px;
              text-transform:uppercase;
              letter-spacing:1px;
            ">
              Potongan Gambar Acak:
            </h4>

            <div style="
              display:grid;
              grid-template-columns:repeat(auto-fit, minmax(130px, 1fr));
              gap:14px;
            ">
              ${
                this.pool.length
                  ? poolHTML
                  : `<span style="color:#64748B; font-weight:bold; grid-column:1/-1;">Semua gambar sudah terpasang!</span>`
              }
            </div>
          </div>

          <button
            class="btn-primary"
            style="
              width:100%;
              font-size:18px;
              padding:16px;
              background:#F97316;
              border-color:#EA580C;
            "
            onclick="Game4Engine.checkAnswer()"
          >
            ✔ CEK URUTAN PUZZLE SAYA
          </button>
        </div>
      </div>
    `;
  }

  static putToSlot(poolIdx) {
    const item = this.pool[poolIdx];
    const firstEmpty = this.slots.indexOf(null);

    if (firstEmpty === -1) {
      safeShowModal(
        '⚠️ Urutan Penuh',
        'Ketiga kotak urutan sudah penuh! Klik kotak yang ingin kamu ganti.'
      );
      return;
    }

    this.slots[firstEmpty] = item;
    this.pool.splice(poolIdx, 1);

    safePlaySound('click');
    this.renderBoard();
  }

  static removeFromSlot(slotIdx) {
    const item = this.slots[slotIdx];
    if (!item) return;

    this.slots[slotIdx] = null;
    this.pool.push(item);

    safePlaySound('click');
    this.renderBoard();
  }

  static checkAnswer() {
    if (this.slots.includes(null)) {
      safeShowModal(
        '⚠️ Belum Lengkap',
        'Masih ada kotak urutan yang kosong! Coba pilih gambar untuk mengisinya.'
      );
      return;
    }

    const isWin =
      this.slots[0].id === 1 &&
      this.slots[1].id === 2 &&
      this.slots[2].id === 3;

    if (isWin) {
      safeMissionSuccess();
    } else {
      safeMissionFail(
        'Urutan gambar masih keliru. Coba perhatikan lagi urutan tahapannya ya!',
        `Game4Engine.startLevel(${this.currentTopic})`
      );
    }
  }
}

window.Game4Engine = Game4Engine;

/* ============================================================================
   GAME 5 - COCOKKAN GAMBAR DENGAN KETERANGAN
============================================================================ */

const GAME5_CASES = [
  {
    title: '🌱 Cocokkan Masalah dan Solusi',
    instruction: 'Klik gambar masalah di kiri, lalu klik keterangan solusi yang cocok di kanan!',
    pairs: [
      {
        id: 'tanaman-layu',
        image: 'assets/images/game5/tanaman layu.jpg',
        icon: '🌱',
        imageTitle: 'Tanaman layu',
        desc: 'Menyiram tanaman dengan air bersih'
      },
      {
        id: 'buku-basah',
        image: 'assets/images/game5/bukubsh.jpg',
        icon: '📚',
        imageTitle: 'Buku basah',
        desc: 'Mengelap dan mengangin-anginkan buku'
      },
      {
        id: 'mainan-berantakan',
        image: 'assets/images/game5/mainan.jpg',
        icon: '🧸',
        imageTitle: 'Mainan berserakan',
        desc: 'Merapikan mainan ke dalam kotak'
      },
      {
        id: 'pensil-patah',
        image: 'assets/images/game5/pensil patah.jpg',
        icon: '✏️',
        imageTitle: 'Pensil patah',
        desc: 'Meraut pensil dengan serutan'
      }
    ]
  },
  {
    title: '🧩 Cocokkan Kejadian dan Tindakan',
    instruction: 'Pasangkan gambar kejadian dengan tindakan yang tepat!',
    pairs: [
      {
        id: 'lampu-mati',
        image: 'assets/images/game5/lampu.png',
        icon: '💡',
        imageTitle: 'Lampu mati',
        desc: 'Meminta bantuan orang tua mengganti lampu'
      },
      {
        id: 'kaus-kaki-kotor',
        image: 'assets/images/game5/kaus kaki kotor.jpg',
        icon: '🧦',
        imageTitle: 'Kaus kaki kotor',
        desc: 'Memasukkan kaus kaki ke keranjang cucian'
      },
      {
        id: 'ban-kempes',
        image: 'assets/images/game5/ban kempes.png',
        icon: '🚲',
        imageTitle: 'Ban sepeda kempes',
        desc: 'Memompa ban sepeda dengan pompa angin'
      },
      {
        id: 'meja-kotor',
        image: 'assets/images/game5/meja kotor.png',
        icon: '📝',
        imageTitle: 'Meja belajar kotor',
        desc: 'Membersihkan meja menggunakan kain lap'
      }
    ]
  }
];

class Game5Engine {
  static currentCase = 0;
  static selectedImageId = null;
  static matchedPairs = {};
  static shuffledImages = [];
  static shuffledTexts = [];

  static renderLevelSelect() {
    if (typeof GameMainManager !== 'undefined') {
      GameMainManager.renderGameHub();
    }
  }

  static startLevel(idx) {
    this.currentCase = idx;
    this.selectedImageId = null;
    this.matchedPairs = {};

    ensureGameAreas('game5-content-area');
    GameNavigation.record('game5', idx);

    const current = GAME5_CASES[idx];
    if (!current) return;

    this.shuffledImages = [...current.pairs].sort(() => Math.random() - 0.5);
    this.shuffledTexts = [...current.pairs].sort(() => Math.random() - 0.5);

    this.renderBoard();
  }

  static renderBoard() {
    ensureGameAreas('game5-content-area');

    const container = document.getElementById('game5-content-area');
    if (!container) return;

    const current = GAME5_CASES[this.currentCase];
    if (!current) return;

    const imageCards = this.shuffledImages.map(pair => {
      const isMatched = this.matchedPairs[pair.id];
      const isSelected = this.selectedImageId === pair.id;

      return `
        <button
          id="g5-img-${pair.id}"
          class="g5-match-card g5-image-card"
          style="
            width:100%;
            min-height:104px;
            display:flex;
            align-items:center;
            gap:14px;
            padding:14px;
            border-radius:22px;
            border:3px solid ${isMatched ? '#22C55E' : isSelected ? '#3B82F6' : '#CBD5E1'};
            background:${isMatched ? '#DCFCE7' : isSelected ? '#EFF6FF' : '#FFFFFF'};
            cursor:${isMatched ? 'default' : 'pointer'};
            transition:all .2s;
            text-align:left;
            box-shadow:${isSelected ? '0 8px 18px rgba(59,130,246,.20)' : '0 6px 16px rgba(15,23,42,.06)'};
            opacity:${isMatched ? '0.95' : '1'};
          "
          ${isMatched ? 'disabled' : ''}
          onclick="Game5Engine.selectImage('${pair.id}')"
        >
          ${Game5Engine.getImageVisual(pair)}

          <div style="min-width:0;">
            <div style="
              font-size:12px;
              font-weight:900;
              color:${isMatched ? '#15803D' : '#2563EB'};
              margin-bottom:4px;
              text-transform:uppercase;
              letter-spacing:.5px;
            ">
              ${isMatched ? 'Sudah Cocok ✅' : 'Gambar'}
            </div>

            <div style="
              font-size:16px;
              font-weight:900;
              color:#0F172A;
              line-height:1.3;
            ">
              ${pair.imageTitle}
            </div>
          </div>
        </button>
      `;
    }).join('');

    const textCards = this.shuffledTexts.map(pair => {
      const isMatched = Object.values(this.matchedPairs).includes(pair.id);

      return `
        <button
          id="g5-text-${pair.id}"
          class="g5-match-card g5-text-card"
          style="
            width:100%;
            min-height:104px;
            display:flex;
            align-items:center;
            gap:12px;
            padding:16px;
            border-radius:22px;
            border:3px solid ${isMatched ? '#22C55E' : '#CBD5E1'};
            background:${isMatched ? '#DCFCE7' : '#FFFFFF'};
            cursor:${isMatched ? 'default' : 'pointer'};
            transition:all .2s;
            text-align:left;
            box-shadow:0 6px 16px rgba(15,23,42,.06);
            opacity:${isMatched ? '0.95' : '1'};
          "
          ${isMatched ? 'disabled' : ''}
          onclick="Game5Engine.selectText('${pair.id}')"
          onmouseover="if(!this.disabled){this.style.borderColor='#F59E0B'; this.style.background='#FFFBEB';}"
          onmouseout="if(!this.disabled){this.style.borderColor='#CBD5E1'; this.style.background='#FFFFFF';}"
        >
          <span style="
            width:46px;
            height:46px;
            min-width:46px;
            border-radius:16px;
            background:${isMatched ? '#22C55E' : '#FEF3C7'};
            color:${isMatched ? '#FFFFFF' : '#92400E'};
            display:flex;
            align-items:center;
            justify-content:center;
            font-size:24px;
            font-weight:900;
          ">
            ${isMatched ? '✓' : '💡'}
          </span>

          <span style="
            flex:1;
            font-size:16px;
            font-weight:900;
            color:#1E293B;
            line-height:1.4;
          ">
            ${pair.desc}
          </span>
        </button>
      `;
    }).join('');

    const totalPairs = current.pairs.length;
    const matchedCount = Object.keys(this.matchedPairs).length;

    container.innerHTML = `
      <style>
        .g5-match-card:hover:not(:disabled) {
          transform: scale(1.02);
        }

        #g5-board-area {
          position: relative;
        }

        #g5-line-svg {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          overflow: visible;
        }

        .g5-column {
          position: relative;
          z-index: 2;
        }

        @media (max-width: 768px) {
          #g5-match-grid {
            grid-template-columns: 1fr !important;
          }

          #g5-line-svg {
            display: none;
          }
        }
      </style>

      <div style="max-width:950px; margin:0 auto; text-align:center;">
        <div style="
          display:flex;
          justify-content:space-between;
          align-items:center;
          margin-bottom:24px;
          gap:14px;
        ">
          ${previousButtonHTML()}

          <span class="hero-tag" style="background:#CA8A04;">
            ${GameNavigation.getMissionText(idxSafeGame5(this.currentCase) + 1)}
          </span>
        </div>

        <div style="
          background:#FFF;
          padding:32px;
          border-radius:36px;
          box-shadow:0 12px 30px rgba(0,0,0,.06);
          border:1px solid #FDE68A;
        ">
          <div style="font-size:58px; margin-bottom:12px;">🧩</div>

          <h3 style="
            font-size:26px;
            font-weight:900;
            color:#1E293B;
            line-height:1.3;
            margin-bottom:8px;
          ">
            ${current.title}
          </h3>

          <p style="
            color:#64748B;
            font-size:15px;
            margin-bottom:14px;
            line-height:1.5;
          ">
            ${current.instruction}
          </p>

          <div style="
            display:inline-flex;
            align-items:center;
            gap:8px;
            background:#FFFBEB;
            color:#92400E;
            padding:9px 16px;
            border-radius:999px;
            font-size:13px;
            font-weight:900;
            margin-bottom:26px;
            border:1px solid #FDE68A;
          ">
            Cocok: ${matchedCount} / ${totalPairs}
          </div>

          <div id="g5-board-area">
            <svg id="g5-line-svg"></svg>

            <div
              id="g5-match-grid"
              style="
                display:grid;
                grid-template-columns:1fr 1fr;
                gap:80px;
                align-items:start;
              "
            >
              <div class="g5-column">
                <div style="
                  font-size:15px;
                  font-weight:900;
                  color:#1D4ED8;
                  margin-bottom:14px;
                  text-align:left;
                ">
                   💥 Masalah
                </div>

                <div style="display:flex; flex-direction:column; gap:14px;">
                  ${imageCards}
                </div>
              </div>

              <div class="g5-column">
                <div style="
                  font-size:15px;
                  font-weight:900;
                  color:#CA8A04;
                  margin-bottom:14px;
                  text-align:left;
                ">
                  💡 Keterangan Solusi
                </div>

                <div style="display:flex; flex-direction:column; gap:14px;">
                  ${textCards}
                </div>
              </div>
            </div>
          </div>

          <p style="
            color:#94A3B8;
            font-size:13px;
            font-weight:700;
            margin-top:24px;
            line-height:1.5;
          ">
            Pilih satu gambar dulu, lalu pilih keterangan yang paling cocok.
          </p>
        </div>
      </div>
    `;

    setTimeout(() => {
      Game5Engine.drawLines();
    }, 80);
  }

  static getImageVisual(pair) {
    return `
      <span style="
        width:70px;
        height:70px;
        min-width:70px;
        border-radius:20px;
        background:#EFF6FF;
        border:1px solid #BFDBFE;
        display:flex;
        align-items:center;
        justify-content:center;
        overflow:hidden;
      ">
        <img
          src="${pair.image}"
          alt="${pair.imageTitle}"
          style="
            width:62px;
            height:62px;
            object-fit:contain;
            display:block;
          "
          onerror="
            this.style.display='none';
            this.nextElementSibling.style.display='flex';
          "
        />

        <span style="
          display:none;
          font-size:40px;
          align-items:center;
          justify-content:center;
        ">
          ${pair.icon || '🖼️'}
        </span>
      </span>
    `;
  }

  static selectImage(pairId) {
    if (this.matchedPairs[pairId]) return;

    this.selectedImageId = pairId;

    document.querySelectorAll('.g5-image-card').forEach(card => {
      if (!card.disabled) {
        card.style.borderColor = '#CBD5E1';
        card.style.background = '#FFFFFF';
        card.style.boxShadow = '0 6px 16px rgba(15,23,42,.06)';
      }
    });

    const selected = document.getElementById(`g5-img-${pairId}`);
    if (selected) {
      selected.style.borderColor = '#3B82F6';
      selected.style.background = '#EFF6FF';
      selected.style.boxShadow = '0 8px 18px rgba(59,130,246,.20)';
    }

    safePlaySound('click');
  }

  static selectText(textPairId) {
    const current = GAME5_CASES[this.currentCase];
    if (!current) return;

    if (!this.selectedImageId) {
      safeMissionFail(
        'Pilih gambar masalah dulu, lalu pilih keterangan solusi yang cocok ya!',
        `Game5Engine.renderBoard()`
      );
      return;
    }

    if (this.selectedImageId === textPairId) {
      this.matchedPairs[this.selectedImageId] = textPairId;

      safePlaySound('correct');

      const imgCard = document.getElementById(`g5-img-${this.selectedImageId}`);
      const txtCard = document.getElementById(`g5-text-${textPairId}`);

      if (imgCard) {
        imgCard.disabled = true;
        imgCard.style.borderColor = '#22C55E';
        imgCard.style.background = '#DCFCE7';
      }

      if (txtCard) {
        txtCard.disabled = true;
        txtCard.style.borderColor = '#22C55E';
        txtCard.style.background = '#DCFCE7';
      }

      this.selectedImageId = null;
      this.drawLines();

      const matchedCount = Object.keys(this.matchedPairs).length;

      if (matchedCount >= current.pairs.length) {
        setTimeout(() => {
          safeMissionSuccess();
        }, 600);
      } else {
        setTimeout(() => {
          this.renderBoard();
        }, 400);
      }
    } else {
      safeMissionFail(
        'Pasangannya belum cocok. Coba perhatikan gambar dan keterangannya lagi ya!',
        `Game5Engine.startLevel(${this.currentCase})`
      );
    }
  }

  static drawLines() {
    const svg = document.getElementById('g5-line-svg');
    const board = document.getElementById('g5-board-area');

    if (!svg || !board) return;

    svg.innerHTML = '';

    const boardRect = board.getBoundingClientRect();
    svg.setAttribute('width', boardRect.width);
    svg.setAttribute('height', boardRect.height);
    svg.setAttribute('viewBox', `0 0 ${boardRect.width} ${boardRect.height}`);

    Object.keys(this.matchedPairs).forEach(imageId => {
      const textId = this.matchedPairs[imageId];

      const imgEl = document.getElementById(`g5-img-${imageId}`);
      const textEl = document.getElementById(`g5-text-${textId}`);

      if (!imgEl || !textEl) return;

      const imgRect = imgEl.getBoundingClientRect();
      const textRect = textEl.getBoundingClientRect();

      const x1 = imgRect.right - boardRect.left;
      const y1 = imgRect.top + imgRect.height / 2 - boardRect.top;

      const x2 = textRect.left - boardRect.left;
      const y2 = textRect.top + textRect.height / 2 - boardRect.top;

      const midX = (x1 + x2) / 2;

      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');

      path.setAttribute('d', `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`);
      path.setAttribute('stroke', '#22C55E');
      path.setAttribute('stroke-width', '5');
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke-linecap', 'round');
      path.setAttribute('stroke-dasharray', '10 8');

      svg.appendChild(path);

      const circleStart = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circleStart.setAttribute('cx', x1);
      circleStart.setAttribute('cy', y1);
      circleStart.setAttribute('r', '7');
      circleStart.setAttribute('fill', '#22C55E');
      svg.appendChild(circleStart);

      const circleEnd = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circleEnd.setAttribute('cx', x2);
      circleEnd.setAttribute('cy', y2);
      circleEnd.setAttribute('r', '7');
      circleEnd.setAttribute('fill', '#22C55E');
      svg.appendChild(circleEnd);
    });
  }
}

function idxSafeGame5(idx) {
  return Number(idx) || 0;
}

window.Game5Engine = Game5Engine;

window.addEventListener('resize', function () {
  if (typeof Game5Engine !== 'undefined') {
    Game5Engine.drawLines();
  }
});

/* ============================================================================
   CSS TAMBAHAN UNTUK TOMBOL SEBELUMNYA
============================================================================ */

(function injectGameNavigationCSS() {
  const style = document.createElement('style');

  style.innerHTML = `
    .game-prev-btn {
      position: relative !important;
      z-index: 99999 !important;
      pointer-events: auto !important;
      cursor: pointer !important;
    }

    #game-content-root {
      position: relative;
      z-index: 10;
    }

    #game1-content-area,
    #game2-content-area,
    #game3-content-area,
    #game4-content-area,
    #game5-content-area {
      position: relative;
      z-index: 10;
    }
  `;

  document.head.appendChild(style);
})();