/**
 * ==========================================================================
 * 🥈 DETEKTIF ALGORITMA - STORAGE MODULE (localStorage Management)
 * ==========================================================================
 */

const STORAGE_PREFIX = 'detektif_algo_';

const AVATAR_LIST = [
  { id: 'algo', name: '🕵️ Detektif Algo', icon: '🕵️' },
  { id: 'robo', name: '🤖 Robo', icon: '🤖' },
  { id: 'luna', name: '🐰 Luna', icon: '🐰' },
  { id: 'bimo', name: '🐻 Bimo', icon: '🐻' }
];

class StorageManager {
  static get(key, defaultValue = null) {
    try {
      const val = localStorage.getItem(STORAGE_PREFIX + key);
      if (val === null) return defaultValue;
      return JSON.parse(val);
    } catch (e) {
      return defaultValue;
    }
  }

  static set(key, value) {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (e) {
      console.error('Gagal menyimpan ke localStorage:', e);
    }
  }

  static remove(key) {
    localStorage.removeItem(STORAGE_PREFIX + key);
  }

  static resetAll() {
    Object.keys(localStorage).forEach(k => {
      if (k.startsWith(STORAGE_PREFIX)) {
        localStorage.removeItem(k);
      }
    });
  }

  static hasParticipant() {
    return !!this.get('namaPeserta');
  }

  static getParticipant() {
    return {
      nama: this.get('namaPeserta', 'Detektif Cilik'),
      kelas: this.get('kelasPeserta', 'Kelas 1'),
      avatar: this.get('avatarPeserta', AVATAR_LIST[0])
    };
  }

  static registerParticipant(nama, kelas) {
    const randomAvatar = AVATAR_LIST[Math.floor(Math.random() * AVATAR_LIST.length)];
    this.set('namaPeserta', nama.trim());
    this.set('kelasPeserta', kelas);
    this.set('avatarPeserta', randomAvatar);
    if (this.get('algoXP') === null) {
      this.set('algoXP', 100);
    }
    this.set('algoNyawa', 3);
    if (this.get('algoBintang') === null) {
      this.set('algoBintang', 0);
    }
    return randomAvatar;
  }

  static addXP(amount) {
    const cur = this.get('algoXP', 0);
    const next = cur + amount;
    this.set('algoXP', next);
    window.dispatchEvent(new CustomEvent('statsUpdated'));
    return next;
  }

  static addBintang(amount = 1) {
    const cur = this.get('algoBintang', 0);
    const next = cur + amount;
    this.set('algoBintang', next);
    window.dispatchEvent(new CustomEvent('statsUpdated'));
    return next;
  }

  static getNyawa() {
    return this.get('algoNyawa', 3);
  }

  static loseNyawa() {
    let cur = this.getNyawa();
    if (cur > 0) cur--;
    this.set('algoNyawa', cur);
    window.dispatchEvent(new CustomEvent('statsUpdated'));
    return cur;
  }

  static restoreNyawa() {
    this.set('algoNyawa', 3);
    window.dispatchEvent(new CustomEvent('statsUpdated'));
  }

  static clearUser() {
    this.remove('namaPeserta');
    this.remove('kelasPeserta');
    this.remove('avatarPeserta');
    this.remove('dashboardMissionIdx');
    this.remove('dashboardMissionSeq');
    this.remove('algoXP');
    this.remove('algoNyawa');
    this.remove('algoBintang');
  }

  static checkAllCompletion() {
    const materi = this.get('materiSelesai', false);
    const game = this.get('gameSelesai', false);
    const latihan = this.get('latihanSelesai', false);
    if (materi && game && latihan) {
      if (typeof BadgeManager !== 'undefined') {
        BadgeManager.evaluateAndAward();
      }
    }
  }
}
