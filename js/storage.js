/**
 * Save The Animals - 3D Puzzle Adventure
 * Game State & LocalStorage Persistence Manager
 */

const STORAGE_KEY = 'SAVE_THE_ANIMALS_SAVE_DATA_V1';

const DEFAULT_STATE = {
  currentLevel: 1,
  highestLevel: 1,
  coins: 200,
  stars: {},
  unlockedAnimals: ['cat'],
  inventory: {
    hints: 3,
    undos: 3,
    skips: 1,
    hearts: 1
  },
  dailyRewards: {
    lastClaimDate: null,
    streak: 0
  },
  achievements: [
    { id: 'first_rescue', title: 'Penyelamat Pemula', desc: 'Selesaikan Level 1 dan selamatkan Mimi!', reward: 100, completed: false, claimed: false },
    { id: 'forest_master', title: 'Penguasa Hutan', desc: 'Selesaikan seluruh 6 level di Green Forest', reward: 200, completed: false, claimed: false },
    { id: 'lava_extinguisher', title: 'Penakluk Lahar', desc: 'Padamkan lahar panas menggunakan air', reward: 150, completed: false, claimed: false },
    { id: 'monster_smasher', title: 'Penumpas Monster', desc: 'Kalahkan monster nakal menggunakan batu', reward: 150, completed: false, claimed: false },
    { id: 'animal_collector', title: 'Sahabat Satwa', desc: 'Kumpulkan minimal 5 jenis hewan lucu', reward: 300, completed: false, claimed: false },
    { id: 'puzzle_grandmaster', title: 'Grandmaster Teka-Teki', desc: 'Taklukkan seluruh 30 level petualangan!', reward: 1000, completed: false, claimed: false }
  ],
  settings: {
    music: true,
    sfx: true,
    musicVolume: 0.6,
    sfxVolume: 0.8
  }
};

class StorageManager {
  constructor() {
    this.state = this.load();
  }

  load() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return {
          ...DEFAULT_STATE,
          ...parsed,
          inventory: { ...DEFAULT_STATE.inventory, ...(parsed.inventory || {}) },
          settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) },
          dailyRewards: { ...DEFAULT_STATE.dailyRewards, ...(parsed.dailyRewards || {}) }
        };
      }
    } catch (e) {
      console.warn('Could not read localStorage:', e);
    }
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Could not write to localStorage:', e);
    }
  }

  reset() {
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.save();
  }

  // PROGRESS & STARS
  completeLevel(levelNum, stars = 3, earnedCoins = 50) {
    this.state.coins += earnedCoins;
    this.state.stars[levelNum] = Math.max(this.state.stars[levelNum] || 0, stars);

    if (levelNum >= this.state.highestLevel && levelNum < 30) {
      this.state.highestLevel = levelNum + 1;
    }
    this.state.currentLevel = Math.min(30, levelNum + 1);

    // Animal unlocks based on progression
    const unlockMap = {
      1: 'cat',
      3: 'rabbit',
      4: 'dog',
      5: 'panda',
      7: 'bear',
      8: 'penguin',
      9: 'fox',
      13: 'hamster',
      14: 'koala',
      20: 'deer'
    };

    let newlyUnlockedAnimal = null;
    if (unlockMap[levelNum] && !this.state.unlockedAnimals.includes(unlockMap[levelNum])) {
      this.state.unlockedAnimals.push(unlockMap[levelNum]);
      newlyUnlockedAnimal = unlockMap[levelNum];
    }

    // Check achievements
    this.checkAchievements();
    this.save();

    return { newlyUnlockedAnimal, earnedCoins, stars };
  }

  checkAchievements() {
    const s = this.state;
    // 1. First rescue
    if (s.stars[1]) s.achievements.find(a => a.id === 'first_rescue').completed = true;
    // 2. Forest master (levels 1-6 completed)
    if ([1,2,3,4,5,6].every(lvl => s.stars[lvl])) s.achievements.find(a => a.id === 'forest_master').completed = true;
    // 3. Lava extinguisher (level 7 completed)
    if (s.stars[7]) s.achievements.find(a => a.id === 'lava_extinguisher').completed = true;
    // 4. Monster smasher (level 13 completed)
    if (s.stars[13]) s.achievements.find(a => a.id === 'monster_smasher').completed = true;
    // 5. Animal collector
    if (s.unlockedAnimals.length >= 5) s.achievements.find(a => a.id === 'animal_collector').completed = true;
    // 6. Grandmaster (level 30 completed)
    if (s.stars[30]) s.achievements.find(a => a.id === 'puzzle_grandmaster').completed = true;
  }

  claimAchievement(id) {
    const ach = this.state.achievements.find(a => a.id === id);
    if (ach && ach.completed && !ach.claimed) {
      ach.claimed = true;
      this.state.coins += ach.reward;
      this.save();
      return ach.reward;
    }
    return 0;
  }

  // INVENTORY / BOOSTERS
  useBooster(type) {
    if (this.state.inventory[type] && this.state.inventory[type] > 0) {
      this.state.inventory[type]--;
      this.save();
      return true;
    }
    return false;
  }

  buyBooster(type, cost, amount = 1) {
    if (this.state.coins >= cost) {
      this.state.coins -= cost;
      this.state.inventory[type] = (this.state.inventory[type] || 0) + amount;
      this.save();
      return true;
    }
    return false;
  }

  // DAILY REWARDS
  canClaimDaily() {
    const today = new Date().toISOString().slice(0, 10);
    return this.state.dailyRewards.lastClaimDate !== today;
  }

  claimDaily() {
    if (!this.canClaimDaily()) return null;
    const today = new Date().toISOString().slice(0, 10);
    this.state.dailyRewards.streak = (this.state.dailyRewards.streak % 7) + 1;
    this.state.dailyRewards.lastClaimDate = today;

    const streakRewards = [
      { coins: 100, booster: 'hints', amount: 1 },
      { coins: 150, booster: 'undos', amount: 1 },
      { coins: 200, booster: 'hints', amount: 2 },
      { coins: 250, booster: 'hearts', amount: 1 },
      { coins: 300, booster: 'undos', amount: 2 },
      { coins: 350, booster: 'skips', amount: 1 },
      { coins: 500, booster: 'hearts', amount: 2 }
    ];

    const reward = streakRewards[this.state.dailyRewards.streak - 1];
    this.state.coins += reward.coins;
    this.state.inventory[reward.booster] = (this.state.inventory[reward.booster] || 0) + reward.amount;
    this.save();

    return { streak: this.state.dailyRewards.streak, ...reward };
  }
}

window.storageManager = new StorageManager();
