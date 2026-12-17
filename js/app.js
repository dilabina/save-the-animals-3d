/**
 * Save The Animals - 3D Puzzle Adventure
 * Main Application Orchestrator & UI Controller
 */

class AppController {
  constructor() {
    this.currentScreen = 'menu';
    this.puzzleEngine = null;
    this.collectionViewer = null;
    this.selectedCollectionAnimal = 'cat';
    this.currentPlayingLevel = 1;
    this.activeShield = false;

    this.init();
  }

  init() {
    // Sync sound settings with stored preferences
    window.soundManager.setSettings(window.storageManager.state.settings);

    this.initPuzzleEngine();
    this.initCollectionViewer();
    this.bindEvents();
    this.updateUI();
    this.renderWorldMap();
    this.renderCollectionNav();

    // Check if daily reward can be notified
    if (window.storageManager.canClaimDaily()) {
      const badge = document.getElementById('daily-notify-badge');
      if (badge) badge.style.display = 'block';
    }
  }

  initPuzzleEngine() {
    const container = document.getElementById('puzzle-canvas-container');
    if (!container) return;

    this.puzzleEngine = new PuzzleEngine(container, {
      onWin: (result) => this.handleLevelWin(result),
      onFail: (reason) => this.handleLevelFail(reason),
      onPinPulled: (pinId) => {
        // Track moves
      }
    });
  }

  // 3D COLLECTION SANCTUARY VIEWER
  initCollectionViewer() {
    const container = document.getElementById('collection-3d-canvas');
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xEDE7F6);

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 280;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(0, 1.6, 4.2);
    camera.lookAt(0, 0.8, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    container.appendChild(renderer.domElement);

    // Cute pastel lights
    const ambLight = new THREE.AmbientLight(0xFFFFFF, 0.8);
    scene.add(ambLight);

    const dirLight = new THREE.DirectionalLight(0xFFF9E6, 0.9);
    dirLight.position.set(3, 6, 4);
    dirLight.castShadow = true;
    scene.add(dirLight);

    // Decorative 3D pedestal
    const pedestalGeo = new THREE.CylinderGeometry(1.4, 1.5, 0.25, 24);
    const pedestalMat = new THREE.MeshLambertMaterial({ color: 0xB4F8C8 });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, -0.12, 0);
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const pedestalRim = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.05, 12, 32), new THREE.MeshLambertMaterial({ color: 0xFFD166 }));
    pedestalRim.rotation.x = Math.PI / 2;
    pedestalRim.position.set(0, 0.0, 0);
    scene.add(pedestalRim);

    this.collectionViewer = {
      scene,
      camera,
      renderer,
      currentChar: null,
      currentGroup: null,
      rotationAngle: 0,
      isDragging: false,
      lastMouseX: 0
    };

    // Touch/drag rotation controls for the cute 3D character
    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      this.collectionViewer.isDragging = true;
      this.collectionViewer.lastMouseX = e.clientX;
    });

    window.addEventListener('pointermove', (e) => {
      if (this.collectionViewer.isDragging && this.collectionViewer.currentGroup) {
        const deltaX = e.clientX - this.collectionViewer.lastMouseX;
        this.collectionViewer.lastMouseX = e.clientX;
        this.collectionViewer.currentGroup.rotation.y += deltaX * 0.02;
      }
    });

    window.addEventListener('pointerup', () => {
      this.collectionViewer.isDragging = false;
    });

    // Render loop for collection viewer
    const clock = new THREE.Clock();
    const animateCollection = () => {
      requestAnimationFrame(animateCollection);
      const delta = clock.getDelta();
      if (this.collectionViewer.currentChar) {
        this.collectionViewer.currentChar.update(delta);
        if (!this.collectionViewer.isDragging && this.collectionViewer.currentGroup) {
          // Slow pleasant auto-rotation
          this.collectionViewer.currentGroup.rotation.y += delta * 0.4;
        }
      }
      renderer.render(scene, camera);
    };
    animateCollection();

    this.showAnimalInCollection(this.selectedCollectionAnimal);
  }

  showAnimalInCollection(animalId) {
    if (!this.collectionViewer) return;
    const { scene } = this.collectionViewer;

    if (this.collectionViewer.currentGroup) {
      scene.remove(this.collectionViewer.currentGroup);
      this.collectionViewer.currentChar = null;
      this.collectionViewer.currentGroup = null;
    }

    const char = new AnimalCharacter(animalId);
    char.group.position.set(0, 0, 0);
    scene.add(char.group);

    this.collectionViewer.currentChar = char;
    this.collectionViewer.currentGroup = char.group;

    this.updateCollectionDetailCard(animalId);
  }

  updateCollectionDetailCard(animalId) {
    const data = ANIMAL_DATA[animalId] || ANIMAL_DATA.cat;
    const isUnlocked = window.storageManager.state.unlockedAnimals.includes(animalId);

    const nameEl = document.getElementById('collection-animal-name');
    const speciesEl = document.getElementById('collection-animal-species');
    const bioEl = document.getElementById('collection-animal-bio');
    const habitatEl = document.getElementById('collection-animal-habitat');
    const statusEl = document.getElementById('collection-animal-status');

    if (nameEl) nameEl.textContent = `${data.emoji} ${data.name}`;
    if (speciesEl) speciesEl.textContent = `${data.species} • ${data.colorName}`;
    if (habitatEl) habitatEl.textContent = `Habitat: ${data.habitat}`;

    if (isUnlocked) {
      if (bioEl) bioEl.textContent = data.description;
      if (statusEl) {
        statusEl.innerHTML = '<span style="color:#2E7D32; font-weight:800;">✓ Telah Diselamatkan</span>';
      }
    } else {
      if (bioEl) bioEl.textContent = 'Hewan ini masih terjebak di suatu tempat berbahaya! Lanjutkan petualangan puzzle untuk menyelamatkannya.';
      if (statusEl) {
        statusEl.innerHTML = '<span style="color:#C62828; font-weight:800;">🔒 Masih Terkunci</span>';
      }
    }

    // Update count indicator
    const countEl = document.getElementById('collection-count-badge');
    if (countEl) {
      const total = Object.keys(ANIMAL_DATA).length;
      const collected = window.storageManager.state.unlockedAnimals.length;
      countEl.textContent = `${collected} / ${total} Terkumpul`;
    }
  }

  // NAVIGATION & SCREEN SWITCHING
  showScreen(screenId) {
    window.soundManager.playClick();
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`screen-${screenId}`);
    if (target) {
      target.classList.add('active');
      this.currentScreen = screenId;
    }

    if (screenId === 'game') {
      setTimeout(() => this.puzzleEngine.onResize(), 50);
    } else if (screenId === 'collection') {
      this.renderCollectionNav();
      this.showAnimalInCollection(this.selectedCollectionAnimal);
      if (this.collectionViewer) {
        const dom = this.collectionViewer.renderer.domElement;
        const container = document.getElementById('collection-3d-canvas');
        if (container && dom) {
          const w = container.clientWidth;
          const h = container.clientHeight;
          this.collectionViewer.camera.aspect = w / h;
          this.collectionViewer.camera.updateProjectionMatrix();
          this.collectionViewer.renderer.setSize(w, h);
        }
      }
    } else if (screenId === 'map') {
      this.renderWorldMap();
    }

    this.updateUI();
  }

  // LEVEL GAMEPLAY
  startLevel(levelNum) {
    this.currentPlayingLevel = levelNum;
    this.activeShield = false;
    this.showScreen('game');

    const levelData = LEVELS_DATA.find(l => l.level === levelNum) || LEVELS_DATA[0];
    
    // Update HUD
    const numEl = document.getElementById('hud-level-num');
    const nameEl = document.getElementById('hud-level-name');
    if (numEl) numEl.textContent = `LEVEL ${levelNum} / 30`;
    if (nameEl) nameEl.textContent = levelData.name;

    this.puzzleEngine.loadLevel(levelNum, this.activeShield);
    this.updateBoosterCounts();
  }

  restartLevel() {
    window.soundManager.playClick();
    this.puzzleEngine.loadLevel(this.currentPlayingLevel, this.activeShield);
  }

  handleLevelWin(result) {
    const completeInfo = window.storageManager.completeLevel(
      result.level,
      result.stars,
      result.coins
    );

    this.updateUI();

    // Check if new animal unlocked!
    if (completeInfo.newlyUnlockedAnimal) {
      this.showAnimalUnlockCelebration(completeInfo.newlyUnlockedAnimal);
    } else {
      this.showWinModal(completeInfo);
    }
  }

  handleLevelFail(reason) {
    const modal = document.getElementById('modal-fail');
    const reasonEl = document.getElementById('fail-reason-text');
    if (reasonEl) reasonEl.textContent = reason;
    if (modal) modal.classList.add('active');
  }

  showWinModal(info) {
    const modal = document.getElementById('modal-win');
    const coinsEl = document.getElementById('win-coins-text');
    if (coinsEl) coinsEl.textContent = `+${info.earnedCoins} Koin`;

    const starsContainer = document.getElementById('win-stars-row');
    if (starsContainer) {
      starsContainer.innerHTML = '';
      for (let i = 1; i <= 3; i++) {
        const star = document.createElement('span');
        star.textContent = '⭐';
        star.style.animationDelay = `${i * 0.2}s`;
        starsContainer.appendChild(star);
      }
    }

    if (modal) modal.classList.add('active');
  }

  showAnimalUnlockCelebration(animalId) {
    const animal = ANIMAL_DATA[animalId];
    if (!animal) return;

    window.soundManager.playStarSound(3);

    const modal = document.getElementById('modal-animal-unlocked');
    const emojiEl = document.getElementById('unlocked-animal-emoji');
    const titleEl = document.getElementById('unlocked-animal-title');
    const descEl = document.getElementById('unlocked-animal-desc');

    if (emojiEl) emojiEl.textContent = animal.emoji;
    if (titleEl) titleEl.textContent = `${animal.name} Berhasil Diselamatkan!`;
    if (descEl) descEl.textContent = animal.description;

    if (modal) modal.classList.add('active');
  }

  // BOOSTERS
  useHint() {
    if (window.storageManager.useBooster('hints')) {
      window.soundManager.playClick();
      this.puzzleEngine.showHint();
      this.updateBoosterCounts();
    } else {
      this.promptBuyBooster('hints', 50);
    }
  }

  useUndo() {
    if (window.storageManager.useBooster('undos')) {
      const success = this.puzzleEngine.undoLastPin();
      if (!success) {
        // refund if nothing to undo
        window.storageManager.state.inventory.undos++;
        window.storageManager.save();
      }
      this.updateBoosterCounts();
    } else {
      this.promptBuyBooster('undos', 40);
    }
  }

  useSkip() {
    if (window.storageManager.useBooster('skips')) {
      window.soundManager.playClick();
      this.updateBoosterCounts();
      // Auto complete current level
      this.handleLevelWin({
        level: this.currentPlayingLevel,
        coins: 50,
        stars: 1
      });
    } else {
      this.promptBuyBooster('skips', 120);
    }
  }

  useHeart() {
    if (this.activeShield) return;
    if (window.storageManager.useBooster('hearts')) {
      window.soundManager.playStarSound(2);
      this.activeShield = true;
      this.puzzleEngine.hasShield = true;
      this.updateBoosterCounts();
      alert('Perisai Hati Aktif! Hewan terlindungi dari 1 bahaya!');
    } else {
      this.promptBuyBooster('hearts', 80);
    }
  }

  promptBuyBooster(type, cost) {
    if (window.storageManager.state.coins >= cost) {
      if (confirm(`Beli 1 ${type.toUpperCase()} seharga ${cost} koin?`)) {
        window.storageManager.buyBooster(type, cost, 1);
        window.soundManager.playCoin();
        this.updateUI();
        this.updateBoosterCounts();
      }
    } else {
      alert('Koin Anda tidak cukup! Kumpulkan lebih banyak koin dengan menyelesaikan level.');
    }
  }

  updateBoosterCounts() {
    const inv = window.storageManager.state.inventory;
    const hintEl = document.getElementById('count-hints');
    const undoEl = document.getElementById('count-undos');
    const skipEl = document.getElementById('count-skips');
    const heartEl = document.getElementById('count-hearts');

    if (hintEl) hintEl.textContent = inv.hints;
    if (undoEl) undoEl.textContent = inv.undos;
    if (skipEl) skipEl.textContent = inv.skips;
    if (heartEl) heartEl.textContent = inv.hearts;
  }

  // WORLD MAP RENDERING
  renderWorldMap() {
    const container = document.getElementById('world-map-container');
    if (!container) return;
    container.innerHTML = '';

    const highest = window.storageManager.state.highestLevel;
    const stars = window.storageManager.state.stars;

    WORLDS_DATA.forEach(w => {
      const card = document.createElement('div');
      card.className = 'world-card';

      const header = document.createElement('div');
      header.className = 'world-card-header';
      header.innerHTML = `
        <div>
          <div class="world-title" style="color:${w.ambientColor}">${w.name}</div>
          <div class="world-desc">${w.title} - ${w.description}</div>
        </div>
      `;
      card.appendChild(header);

      const grid = document.createElement('div');
      grid.className = 'level-grid';

      w.levels.forEach(lvl => {
        const node = document.createElement('div');
        node.className = 'level-node';

        const isUnlocked = lvl <= highest;
        const isCurrent = lvl === highest;
        const starCount = stars[lvl] || 0;

        if (isCurrent) node.classList.add('current');
        else if (isUnlocked) node.classList.add('unlocked');
        else node.classList.add('locked');

        let starText = '';
        for (let s = 0; s < 3; s++) {
          starText += (s < starCount) ? '⭐' : '☆';
        }

        node.innerHTML = `
          <div class="level-node-num">${isUnlocked ? lvl : '🔒'}</div>
          <div class="level-node-stars">${isUnlocked ? starText : ''}</div>
        `;

        if (isUnlocked) {
          node.addEventListener('click', () => {
            this.startLevel(lvl);
          });
        }

        grid.appendChild(node);
      });

      card.appendChild(grid);
      container.appendChild(card);
    });
  }

  // COLLECTION NAVIGATION
  renderCollectionNav() {
    const navBar = document.getElementById('collection-animal-tabs');
    if (!navBar) return;
    navBar.innerHTML = '';

    const unlocked = window.storageManager.state.unlockedAnimals;

    Object.keys(ANIMAL_DATA).forEach(id => {
      const data = ANIMAL_DATA[id];
      const btn = document.createElement('button');
      btn.className = 'animal-thumb-btn';

      if (id === this.selectedCollectionAnimal) btn.classList.add('selected');
      if (!unlocked.includes(id)) btn.classList.add('locked');

      btn.innerHTML = `<span>${data.emoji}</span>`;
      btn.addEventListener('click', () => {
        window.soundManager.playClick();
        this.selectedCollectionAnimal = id;
        this.renderCollectionNav();
        this.showAnimalInCollection(id);
      });

      navBar.appendChild(btn);
    });
  }

  // UI STATE UPDATES
  updateUI() {
    const coins = window.storageManager.state.coins;
    document.querySelectorAll('.player-coins-val').forEach(el => {
      el.textContent = coins.toLocaleString();
    });
  }

  // EVENT BINDINGS
  bindEvents() {
    // Top menu play button
    const btnPlay = document.getElementById('btn-menu-play');
    if (btnPlay) {
      btnPlay.addEventListener('click', () => {
        const highest = window.storageManager.state.highestLevel;
        this.startLevel(highest);
      });
    }

    // Menu Map button
    const btnMap = document.getElementById('btn-menu-map');
    if (btnMap) {
      btnMap.addEventListener('click', () => this.showScreen('map'));
    }

    // Menu Collection button
    const btnCollection = document.getElementById('btn-menu-collection');
    if (btnCollection) {
      btnCollection.addEventListener('click', () => this.showScreen('collection'));
    }

    // Menu Shop button
    const btnShop = document.getElementById('btn-menu-shop');
    if (btnShop) {
      btnShop.addEventListener('click', () => this.showScreen('shop'));
    }

    // Back to menu buttons
    document.querySelectorAll('.btn-back-to-menu').forEach(btn => {
      btn.addEventListener('click', () => this.showScreen('menu'));
    });

    // In-game HUD buttons
    const btnHudMap = document.getElementById('btn-hud-map');
    if (btnHudMap) btnHudMap.addEventListener('click', () => this.showScreen('map'));

    const btnHudRestart = document.getElementById('btn-hud-restart');
    if (btnHudRestart) btnHudRestart.addEventListener('click', () => this.restartLevel());

    // Boosters in gameplay
    const btnHint = document.getElementById('btn-booster-hint');
    if (btnHint) btnHint.addEventListener('click', () => this.useHint());

    const btnUndo = document.getElementById('btn-booster-undo');
    if (btnUndo) btnUndo.addEventListener('click', () => this.useUndo());

    const btnSkip = document.getElementById('btn-booster-skip');
    if (btnSkip) btnSkip.addEventListener('click', () => this.useSkip());

    const btnHeart = document.getElementById('btn-booster-heart');
    if (btnHeart) btnHeart.addEventListener('click', () => this.useHeart());

    // Modals buttons
    const btnWinNext = document.getElementById('btn-win-next');
    if (btnWinNext) {
      btnWinNext.addEventListener('click', () => {
        document.getElementById('modal-win').classList.remove('active');
        const nextLvl = Math.min(30, this.currentPlayingLevel + 1);
        this.startLevel(nextLvl);
      });
    }

    const btnWinMap = document.getElementById('btn-win-map');
    if (btnWinMap) {
      btnWinMap.addEventListener('click', () => {
        document.getElementById('modal-win').classList.remove('active');
        this.showScreen('map');
      });
    }

    const btnFailRetry = document.getElementById('btn-fail-retry');
    if (btnFailRetry) {
      btnFailRetry.addEventListener('click', () => {
        document.getElementById('modal-fail').classList.remove('active');
        this.restartLevel();
      });
    }

    const btnFailUndo = document.getElementById('btn-fail-undo');
    if (btnFailUndo) {
      btnFailUndo.addEventListener('click', () => {
        document.getElementById('modal-fail').classList.remove('active');
        this.useUndo();
      });
    }

    const btnUnlockOk = document.getElementById('btn-unlocked-continue');
    if (btnUnlockOk) {
      btnUnlockOk.addEventListener('click', () => {
        document.getElementById('modal-animal-unlocked').classList.remove('active');
        this.showWinModal({
          earnedCoins: 50,
          stars: 3
        });
      });
    }

    // Collection action buttons (trigger cute animations in 3D viewer)
    const btnAnimJump = document.getElementById('btn-anim-jump');
    if (btnAnimJump) {
      btnAnimJump.addEventListener('click', () => {
        if (this.collectionViewer.currentChar) {
          window.soundManager.playAnimalCheer(this.selectedCollectionAnimal);
          this.collectionViewer.currentChar.setAnimation('jump');
        }
      });
    }

    const btnAnimHappy = document.getElementById('btn-anim-happy');
    if (btnAnimHappy) {
      btnAnimHappy.addEventListener('click', () => {
        if (this.collectionViewer.currentChar) {
          window.soundManager.playStarSound(2);
          this.collectionViewer.currentChar.setAnimation('happy');
        }
      });
    }

    const btnAnimSleep = document.getElementById('btn-anim-sleep');
    if (btnAnimSleep) {
      btnAnimSleep.addEventListener('click', () => {
        if (this.collectionViewer.currentChar) {
          window.soundManager.playClick();
          this.collectionViewer.currentChar.setAnimation('sleep');
        }
      });
    }

    // Settings Modal
    const btnSettings = document.getElementById('btn-menu-settings');
    const modalSettings = document.getElementById('modal-settings');
    const btnCloseSettings = document.getElementById('btn-close-settings');

    if (btnSettings && modalSettings) {
      btnSettings.addEventListener('click', () => {
        modalSettings.classList.add('active');
        this.loadSettingsUI();
      });
    }

    if (btnCloseSettings && modalSettings) {
      btnCloseSettings.addEventListener('click', () => {
        modalSettings.classList.remove('active');
      });
    }

    // Settings inputs
    const togMusic = document.getElementById('toggle-music');
    const togSfx = document.getElementById('toggle-sfx');
    const volMusic = document.getElementById('slider-music');
    const volSfx = document.getElementById('slider-sfx');

    if (togMusic) {
      togMusic.addEventListener('change', (e) => {
        window.storageManager.state.settings.music = e.target.checked;
        window.storageManager.save();
        window.soundManager.setSettings(window.storageManager.state.settings);
      });
    }
    if (togSfx) {
      togSfx.addEventListener('change', (e) => {
        window.storageManager.state.settings.sfx = e.target.checked;
        window.storageManager.save();
        window.soundManager.setSettings(window.storageManager.state.settings);
      });
    }
    if (volMusic) {
      volMusic.addEventListener('input', (e) => {
        window.storageManager.state.settings.musicVolume = parseFloat(e.target.value);
        window.storageManager.save();
        window.soundManager.setSettings(window.storageManager.state.settings);
      });
    }
    if (volSfx) {
      volSfx.addEventListener('input', (e) => {
        window.storageManager.state.settings.sfxVolume = parseFloat(e.target.value);
        window.storageManager.save();
        window.soundManager.setSettings(window.storageManager.state.settings);
      });
    }

    const btnReset = document.getElementById('btn-reset-progress');
    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (confirm('Yakin ingin mereset seluruh progress permainan? Semua koin dan level akan kembali ke awal.')) {
          window.storageManager.reset();
          window.soundManager.setSettings(window.storageManager.state.settings);
          this.updateUI();
          this.renderWorldMap();
          this.renderCollectionNav();
          alert('Progress berhasil direset.');
          modalSettings.classList.remove('active');
          this.showScreen('menu');
        }
      });
    }

    // How to play modal
    const btnHowTo = document.getElementById('btn-menu-howto');
    const modalHowTo = document.getElementById('modal-howto');
    const btnCloseHowTo = document.getElementById('btn-close-howto');
    if (btnHowTo && modalHowTo) {
      btnHowTo.addEventListener('click', () => modalHowTo.classList.add('active'));
    }
    if (btnCloseHowTo && modalHowTo) {
      btnCloseHowTo.addEventListener('click', () => modalHowTo.classList.remove('active'));
    }

    // Daily Rewards Modal
    const btnDaily = document.getElementById('btn-menu-daily');
    const modalDaily = document.getElementById('modal-daily');
    const btnCloseDaily = document.getElementById('btn-close-daily');
    const btnClaimDaily = document.getElementById('btn-claim-daily');

    if (btnDaily && modalDaily) {
      btnDaily.addEventListener('click', () => {
        modalDaily.classList.add('active');
        this.renderDailyModal();
      });
    }
    if (btnCloseDaily && modalDaily) {
      btnCloseDaily.addEventListener('click', () => modalDaily.classList.remove('active'));
    }
    if (btnClaimDaily) {
      btnClaimDaily.addEventListener('click', () => {
        const reward = window.storageManager.claimDaily();
        if (reward) {
          window.soundManager.playCoin();
          alert(`Selamat! Anda mendapatkan ${reward.coins} Koin dan ${reward.amount} ${reward.booster.toUpperCase()}!`);
          this.updateUI();
          this.renderDailyModal();
          const badge = document.getElementById('daily-notify-badge');
          if (badge) badge.style.display = 'none';
        }
      });
    }

    // Achievements Modal
    const btnAch = document.getElementById('btn-menu-achievements');
    const modalAch = document.getElementById('modal-achievements');
    const btnCloseAch = document.getElementById('btn-close-achievements');
    if (btnAch && modalAch) {
      btnAch.addEventListener('click', () => {
        modalAch.classList.add('active');
        this.renderAchievementsModal();
      });
    }
    if (btnCloseAch && modalAch) {
      btnCloseAch.addEventListener('click', () => modalAch.classList.remove('active'));
    }

    // Shop purchase buttons
    document.querySelectorAll('.btn-buy-shop-item').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const type = btn.getAttribute('data-type');
        const cost = parseInt(btn.getAttribute('data-cost'), 10);
        const amount = parseInt(btn.getAttribute('data-amount') || '1', 10);

        if (window.storageManager.buyBooster(type, cost, amount)) {
          window.soundManager.playCoin();
          alert(`Berhasil membeli ${amount} ${type.toUpperCase()}!`);
          this.updateUI();
        } else {
          alert('Koin tidak mencukupi!');
        }
      });
    });

    // Touch/click audio context unlock
    const unlockAudio = () => {
      window.soundManager.init();
      window.soundManager.resume();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio);
    window.addEventListener('keydown', unlockAudio);
  }

  loadSettingsUI() {
    const s = window.storageManager.state.settings;
    const togMusic = document.getElementById('toggle-music');
    const togSfx = document.getElementById('toggle-sfx');
    const volMusic = document.getElementById('slider-music');
    const volSfx = document.getElementById('slider-sfx');

    if (togMusic) togMusic.checked = s.music;
    if (togSfx) togSfx.checked = s.sfx;
    if (volMusic) volMusic.value = s.musicVolume;
    if (volSfx) volSfx.value = s.sfxVolume;
  }

  renderDailyModal() {
    const canClaim = window.storageManager.canClaimDaily();
    const streak = window.storageManager.state.dailyRewards.streak;
    const btn = document.getElementById('btn-claim-daily');
    const streakEl = document.getElementById('daily-streak-text');

    if (streakEl) streakEl.textContent = `Streak Harian: Hari ke-${streak || 1} / 7`;
    if (btn) {
      if (canClaim) {
        btn.disabled = false;
        btn.textContent = 'KLAIM HADIAH HARI INI';
        btn.classList.add('btn-green');
      } else {
        btn.disabled = true;
        btn.textContent = 'SUDAH DIKLAIM HARI INI';
        btn.classList.remove('btn-green');
      }
    }
  }

  renderAchievementsModal() {
    const container = document.getElementById('achievements-list-container');
    if (!container) return;
    container.innerHTML = '';

    window.storageManager.checkAchievements();
    const list = window.storageManager.state.achievements;

    list.forEach(ach => {
      const item = document.createElement('div');
      item.className = 'shop-card';
      item.style.padding = '12px 16px';

      let statusBtn = '';
      if (ach.claimed) {
        statusBtn = '<span style="color:#2E7D32; font-weight:800;">✓ Selesai</span>';
      } else if (ach.completed) {
        statusBtn = `<button class="btn-cute btn-green" style="padding:6px 14px; font-size:0.85rem;" data-id="${ach.id}">KLAIM +${ach.reward}</button>`;
      } else {
        statusBtn = '<span style="color:#757575; font-size:0.85rem;">Belum Terbuka</span>';
      }

      item.innerHTML = `
        <div class="shop-card-left">
          <div class="shop-icon-bubble" style="width:44px; height:44px; font-size:1.3rem;">🏆</div>
          <div>
            <div class="shop-title" style="font-size:0.95rem;">${ach.title}</div>
            <div class="shop-desc">${ach.desc}</div>
          </div>
        </div>
        <div>${statusBtn}</div>
      `;

      const claimBtn = item.querySelector('button');
      if (claimBtn) {
        claimBtn.addEventListener('click', () => {
          const reward = window.storageManager.claimAchievement(ach.id);
          if (reward > 0) {
            window.soundManager.playCoin();
            this.updateUI();
            this.renderAchievementsModal();
          }
        });
      }

      container.appendChild(item);
    });
  }
}

// Instantiate upon DOM loaded
window.addEventListener('DOMContentLoaded', () => {
  window.app = new AppController();
});
