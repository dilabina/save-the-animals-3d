/**
 * Save The Animals - 3D Puzzle Adventure
 * 3D Chamber Rendering Engine, Pin Interaction, Fluid/Boulder Physics & AI
 */

class PuzzleEngine {
  constructor(canvasContainer, callbacks = {}) {
    this.container = canvasContainer;
    this.callbacks = callbacks; // onWin, onFail, onPinPulled, onCoinEarned

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.currentLevelData = null;
    this.worldData = null;
    this.isLevelActive = false;
    this.isGameOver = false;

    // Game objects
    this.animals = [];
    this.pins = [];
    this.boulders = [];
    this.monsters = [];
    this.liquidParticles = [];
    this.solidStones = [];
    this.spikes = [];
    this.effects = [];
    this.hintArrow = null;

    // Pull pin drag state
    this.activePin = null;
    this.dragStartPos = null;
    this.pulledHistory = [];
    this.hasShield = false;

    // Animation & Loop
    this.clock = new THREE.Clock();
    this.animFrameId = null;

    this.initThree();
    this.setupEvents();
  }

  initThree() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xDCEDC8);

    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;

    // Orthographic-like gentle perspective for crisp 3D puzzle view
    this.camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    this.camera.position.set(0, 3.2, 11);
    this.camera.lookAt(0, 2.8, 0);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.container.appendChild(this.renderer.domElement);

    // Pastel lighting setup
    this.ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.75);
    this.scene.add(this.ambientLight);

    this.dirLight = new THREE.DirectionalLight(0xFFFAF0, 0.85);
    this.dirLight.position.set(6, 12, 8);
    this.dirLight.castShadow = true;
    this.dirLight.shadow.mapSize.width = 1024;
    this.dirLight.shadow.mapSize.height = 1024;
    this.dirLight.shadow.camera.near = 0.5;
    this.dirLight.shadow.camera.far = 25;
    this.dirLight.shadow.camera.left = -6;
    this.dirLight.shadow.camera.right = 6;
    this.dirLight.shadow.camera.top = 8;
    this.dirLight.shadow.camera.bottom = -2;
    this.scene.add(this.dirLight);

    // Secondary fill light for soft pastel shadows
    const fillLight = new THREE.DirectionalLight(0xE0F7FA, 0.4);
    fillLight.position.set(-6, 4, 6);
    this.scene.add(fillLight);

    window.addEventListener('resize', () => this.onResize());
    this.startLoop();
  }

  onResize() {
    if (!this.container || !this.renderer || !this.camera) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  startLoop() {
    const loop = () => {
      this.animFrameId = requestAnimationFrame(loop);
      this.update();
      this.renderer.render(this.scene, this.camera);
    };
    loop();
  }

  stopLoop() {
    if (this.animFrameId) {
      cancelAnimationFrame(this.animFrameId);
      this.animFrameId = null;
    }
  }

  // BUILD CHAMBER & ENVIRONMENT
  loadLevel(levelNum, hasShield = false) {
    this.clearLevel();
    this.hasShield = hasShield;
    this.isGameOver = false;
    this.isLevelActive = true;
    this.pulledHistory = [];

    const levelData = LEVELS_DATA.find(l => l.level === levelNum) || LEVELS_DATA[0];
    this.currentLevelData = levelData;

    const world = WORLDS_DATA.find(w => w.id === levelData.world) || WORLDS_DATA[0];
    this.worldData = world;

    // Set background color theme
    this.scene.background = new THREE.Color(world.bgColor);
    this.ambientLight.color = new THREE.Color(world.ambientColor);

    this.buildChamber(world);
    this.buildExit(levelData.exit);
    this.buildSpikes(levelData.spikes || []);
    this.buildPins(levelData.pins || []);
    this.buildBoulders(levelData.boulders || []);
    this.buildMonsters(levelData.monsters || []);
    this.buildLiquids(levelData.liquids || []);
    this.buildAnimals(levelData.animal, levelData.secondaryAnimal);
  }

  clearLevel() {
    while (this.scene.children.length > 0) {
      const obj = this.scene.children[0];
      this.scene.remove(obj);
    }
    // Re-add lights
    this.scene.add(this.ambientLight);
    this.scene.add(this.dirLight);

    this.animals = [];
    this.pins = [];
    this.boulders = [];
    this.monsters = [];
    this.liquidParticles = [];
    this.solidStones = [];
    this.spikes = [];
    this.effects = [];
    this.hintArrow = null;
  }

  buildChamber(world) {
    const chamberGroup = new THREE.Group();

    // 1. Back wall (soft pastel tiles)
    const wallGeo = new THREE.BoxGeometry(6.6, 8.2, 0.4);
    const wallMat = new THREE.MeshLambertMaterial({ color: 0xFDFBF7 });
    const backWall = new THREE.Mesh(wallGeo, wallMat);
    backWall.position.set(0, 3.8, -0.6);
    backWall.receiveShadow = true;
    chamberGroup.add(backWall);

    // Decorative wall grid/panel lines
    const gridHelper = new THREE.GridHelper(6.0, 6, 0xE0E0E0, 0xECEFF1);
    gridHelper.rotation.x = Math.PI / 2;
    gridHelper.position.set(0, 3.8, -0.38);
    chamberGroup.add(gridHelper);

    // 2. Floor
    const floorGeo = new THREE.BoxGeometry(7.0, 0.6, 2.4);
    const floorMat = new THREE.MeshLambertMaterial({ color: world.themeColor });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.position.set(0, -0.2, 0);
    floor.receiveShadow = true;
    chamberGroup.add(floor);

    // 3. Side walls
    const sideGeo = new THREE.BoxGeometry(0.5, 8.2, 2.4);
    const sideMat = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });

    const leftWall = new THREE.Mesh(sideGeo, sideMat);
    leftWall.position.set(-3.25, 3.8, 0);
    chamberGroup.add(leftWall);

    const rightWall = new THREE.Mesh(sideGeo, sideMat);
    rightWall.position.set(3.25, 3.8, 0);
    chamberGroup.add(rightWall);

    // 4. Ceiling
    const ceilGeo = new THREE.BoxGeometry(7.0, 0.5, 2.4);
    const ceil = new THREE.Mesh(ceilGeo, sideMat);
    ceil.position.set(0, 8.0, 0);
    chamberGroup.add(ceil);

    // 5. Pastel Trim Frames
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xFFD166 });
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.15, 0.15), trimMat);
    topTrim.position.set(0, 7.8, 1.1);
    chamberGroup.add(topTrim);

    const botTrim = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.15, 0.15), trimMat);
    botTrim.position.set(0, 0.1, 1.1);
    chamberGroup.add(botTrim);

    this.scene.add(chamberGroup);
  }

  buildExit(exitPos) {
    if (!exitPos) return;
    const exitGroup = new THREE.Group();
    exitGroup.position.set(exitPos.x, exitPos.y, 0);

    // Glowing green sanctuary arch / portal
    const archMat = new THREE.MeshLambertMaterial({ color: 0x06D6A0 });
    const postGeo = new THREE.CylinderGeometry(0.08, 0.08, 1.8, 12);
    
    const postL = new THREE.Mesh(postGeo, archMat);
    postL.position.set(-0.6, 0.8, 0);
    exitGroup.add(postL);

    const postR = new THREE.Mesh(postGeo, archMat);
    postR.position.set(0.6, 0.8, 0);
    exitGroup.add(postR);

    const topBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 1.3, 12), archMat);
    topBeam.rotation.z = Math.PI / 2;
    topBeam.position.set(0, 1.7, 0);
    exitGroup.add(topBeam);

    // Sanctuary Banner / Flag
    const bannerMat = new THREE.MeshLambertMaterial({ color: 0xFFD166 });
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.4), bannerMat);
    banner.position.set(0, 1.35, 0.05);
    exitGroup.add(banner);

    // Soft glowing exit floor pad
    const padGeo = new THREE.CylinderGeometry(0.7, 0.7, 0.08, 16);
    const padMat = new THREE.MeshLambertMaterial({ color: 0xB4F8C8 });
    const pad = new THREE.Mesh(padGeo, padMat);
    pad.position.set(0, 0.04, 0);
    exitGroup.add(pad);

    this.exitZone = { x: exitPos.x, y: exitPos.y, radius: 0.9 };
    this.scene.add(exitGroup);
  }

  buildPins(pinsConfig) {
    this.pins = [];
    pinsConfig.forEach(cfg => {
      const pinObj = this.createPin(cfg);
      this.pins.push(pinObj);
      this.scene.add(pinObj.group);
    });
  }

  createPin(cfg) {
    const group = new THREE.Group();
    group.position.set(cfg.x, cfg.y, 0);

    const isVert = cfg.type === 'vertical';
    const shaftRadius = 0.09;
    const shaftLen = cfg.length || 2.4;

    // Pin shaft (Metallic golden bar)
    const shaftMat = new THREE.MeshStandardMaterial({
      color: 0xF4A261,
      metalness: 0.6,
      roughness: 0.3
    });
    const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, shaftLen, 16);
    const shaft = new THREE.Mesh(shaftGeo, shaftMat);
    shaft.castShadow = true;

    if (!isVert) {
      shaft.rotation.z = Math.PI / 2;
    }
    group.add(shaft);

    // Pin handle / Jewel knob on the pulling end
    const handleMat = new THREE.MeshStandardMaterial({
      color: 0xE76F51,
      metalness: 0.2,
      roughness: 0.2
    });
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xE9C46A,
      metalness: 0.8,
      roughness: 0.2
    });

    const knob = new THREE.Group();
    // Round jewel
    const jewel = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16), handleMat);
    knob.add(jewel);

    // Pulling ring
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.06, 12, 24), ringMat);
    knob.add(ring);

    // Position knob based on pull direction
    const halfLen = shaftLen / 2;
    if (cfg.dir === 'right') knob.position.set(halfLen, 0, 0);
    else if (cfg.dir === 'left') knob.position.set(-halfLen, 0, 0);
    else if (cfg.dir === 'up') knob.position.set(0, halfLen, 0);
    else if (cfg.dir === 'down') knob.position.set(0, -halfLen, 0);

    group.add(knob);

    // Label on pin
    if (cfg.label) {
      // Small indicator badge
      const badge = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
      badge.position.copy(knob.position);
      badge.position.z += 0.2;
      group.add(badge);
    }

    return {
      config: cfg,
      group: group,
      shaft: shaft,
      knob: knob,
      state: 'inserted', // 'inserted', 'pulling', 'pulled'
      originalPos: new THREE.Vector3(cfg.x, cfg.y, 0),
      currentOffset: 0,
      pulledLength: shaftLen + 0.6
    };
  }

  buildBoulders(bouldersConfig) {
    this.boulders = [];
    bouldersConfig.forEach(cfg => {
      const geo = new THREE.DodecahedronGeometry(cfg.r || 0.45, 1);
      const mat = new THREE.MeshLambertMaterial({ color: 0x8D6E63 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(cfg.x, cfg.y, 0);
      mesh.castShadow = true;
      this.scene.add(mesh);

      this.boulders.push({
        id: cfg.id,
        mesh: mesh,
        x: cfg.x,
        y: cfg.y,
        vx: 0,
        vy: 0,
        radius: cfg.r || 0.45,
        isActive: true
      });
    });
  }

  buildMonsters(monstersConfig) {
    this.monsters = [];
    monstersConfig.forEach(cfg => {
      const group = new THREE.Group();
      group.position.set(cfg.x, cfg.y, 0);

      // Grumpy cute monster body (purple blob)
      const bodyMat = new THREE.MeshLambertMaterial({ color: 0x9B5DE5 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 16), bodyMat);
      body.castShadow = true;
      group.add(body);

      // Angry cute eyes
      const eyeMat = new THREE.MeshBasicMaterial({ color: 0xFFFFFF });
      const pupilMat = new THREE.MeshBasicMaterial({ color: 0x000000 });

      const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), eyeMat);
      eyeL.position.set(-0.16, 0.1, 0.35);
      group.add(eyeL);
      const pupilL = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), pupilMat);
      pupilL.position.set(-0.14, 0.1, 0.42);
      group.add(pupilL);

      const eyeR = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), eyeMat);
      eyeR.position.set(0.16, 0.1, 0.35);
      group.add(eyeR);
      const pupilR = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), pupilMat);
      pupilR.position.set(0.14, 0.1, 0.42);
      group.add(pupilR);

      // Little cute horns
      const hornMat = new THREE.MeshLambertMaterial({ color: 0xFEE440 });
      const hornGeo = new THREE.ConeGeometry(0.08, 0.22, 8);
      const hornL = new THREE.Mesh(hornGeo, hornMat);
      hornL.position.set(-0.25, 0.4, 0);
      hornL.rotation.z = 0.3;
      group.add(hornL);

      const hornR = new THREE.Mesh(hornGeo, hornMat);
      hornR.position.set(0.25, 0.4, 0);
      hornR.rotation.z = -0.3;
      group.add(hornR);

      this.scene.add(group);
      this.monsters.push({
        id: cfg.id,
        group: group,
        x: cfg.x,
        y: cfg.y,
        radius: 0.42,
        isAlive: true
      });
    });
  }

  buildSpikes(spikesConfig) {
    this.spikes = [];
    spikesConfig.forEach(cfg => {
      const group = new THREE.Group();
      group.position.set(cfg.x, cfg.y, 0);

      const spikeMat = new THREE.MeshLambertMaterial({ color: 0xE63946 });
      const count = Math.max(2, Math.floor((cfg.width || 1.2) / 0.3));
      const spacing = (cfg.width || 1.2) / count;

      for (let i = 0; i < count; i++) {
        const spike = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.35, 8), spikeMat);
        spike.position.set(-cfg.width / 2 + i * spacing + spacing / 2, 0.17, 0);
        group.add(spike);
      }

      this.scene.add(group);
      this.spikes.push({
        x: cfg.x,
        y: cfg.y,
        width: cfg.width || 1.2,
        group: group
      });
    });
  }

  buildLiquids(liquidsConfig) {
    this.liquidParticles = [];
    liquidsConfig.forEach(cfg => {
      const isWater = cfg.type === 'water';
      const count = cfg.count || 18;
      const radius = 0.15;
      const color = isWater ? 0x00B4D8 : 0xFF4D4D;

      for (let i = 0; i < count; i++) {
        const geo = new THREE.SphereGeometry(radius, 10, 10);
        const mat = new THREE.MeshLambertMaterial({
          color: color,
          transparent: isWater,
          opacity: isWater ? 0.85 : 0.95
        });
        const mesh = new THREE.Mesh(geo, mat);
        
        // Stagger spawn around source
        const offsetX = (Math.random() - 0.5) * 0.6;
        const offsetY = (Math.random() - 0.5) * 0.6;
        mesh.position.set(cfg.x + offsetX, cfg.y + offsetY, 0);
        this.scene.add(mesh);

        this.liquidParticles.push({
          type: cfg.type, // 'water' or 'lava'
          mesh: mesh,
          x: cfg.x + offsetX,
          y: cfg.y + offsetY,
          vx: (Math.random() - 0.5) * 0.3,
          vy: 0,
          radius: radius,
          isActive: true
        });
      }
    });
  }

  buildAnimals(primaryConfig, secondaryConfig) {
    this.animals = [];

    const addOne = (cfg, isPrimary = true) => {
      if (!cfg) return;
      const char = new AnimalCharacter(cfg.type || 'cat');
      char.group.position.set(cfg.x, cfg.y, 0);
      char.group.scale.setScalar(0.75); // scaled nicely for puzzle chamber
      this.scene.add(char.group);

      this.animals.push({
        character: char,
        x: cfg.x,
        y: cfg.y,
        vx: 0,
        vy: 0,
        targetX: cfg.x,
        isSafe: false,
        isAlive: true,
        isPrimary: isPrimary,
        radius: 0.45
      });
    };

    addOne(primaryConfig, true);
    if (secondaryConfig) {
      addOne(secondaryConfig, false);
    }
  }

  // INTERACTIVE TOUCH / POINTER EVENTS
  setupEvents() {
    const dom = this.renderer.domElement;

    const getPointerCoords = (e) => {
      const rect = dom.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      const clientY = e.touches ? e.touches[0].clientY : e.clientY;
      return {
        x: ((clientX - rect.left) / rect.width) * 2 - 1,
        y: -((clientY - rect.top) / rect.height) * 2 + 1,
        rawX: clientX,
        rawY: clientY
      };
    };

    const handlePointerDown = (e) => {
      if (!this.isLevelActive || this.isGameOver) return;
      const coords = getPointerCoords(e);
      this.pointer.x = coords.x;
      this.pointer.y = coords.y;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      
      // Raycast against pins
      const pinMeshes = [];
      this.pins.forEach(p => {
        if (p.state === 'inserted') {
          p.group.traverse(child => {
            if (child.isMesh) {
              child.userData.pinObj = p;
              pinMeshes.push(child);
            }
          });
        }
      });

      const intersects = this.raycaster.intersectObjects(pinMeshes);
      if (intersects.length > 0) {
        const hit = intersects[0];
        const pinObj = hit.object.userData.pinObj;
        if (pinObj && pinObj.state === 'inserted') {
          this.pullPin(pinObj);
        }
      }
    };

    dom.addEventListener('pointerdown', handlePointerDown);
    dom.addEventListener('touchstart', handlePointerDown, { passive: true });
  }

  pullPin(pinObj) {
    if (!pinObj || pinObj.state !== 'inserted') return;
    pinObj.state = 'pulling';

    window.soundManager.playPinPull();
    this.createSparkleEffect(pinObj.group.position.x, pinObj.group.position.y);

    // Animate pin sliding out smoothly
    const cfg = pinObj.config;
    const targetOffset = pinObj.pulledLength;
    const startTime = performance.now();
    const duration = 280; // ms

    const animatePull = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1.0, elapsed / duration);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const currentShift = targetOffset * ease;

      if (cfg.dir === 'right') pinObj.group.position.x = pinObj.originalPos.x + currentShift;
      else if (cfg.dir === 'left') pinObj.group.position.x = pinObj.originalPos.x - currentShift;
      else if (cfg.dir === 'up') pinObj.group.position.y = pinObj.originalPos.y + currentShift;
      else if (cfg.dir === 'down') pinObj.group.position.y = pinObj.originalPos.y - currentShift;

      if (progress < 1.0) {
        requestAnimationFrame(animatePull);
      } else {
        pinObj.state = 'pulled';
        this.pulledHistory.push(pinObj);
        if (this.callbacks.onPinPulled) {
          this.callbacks.onPinPulled(pinObj.config.id);
        }
        this.hideHint();
      }
    };

    requestAnimationFrame(animatePull);
  }

  undoLastPin() {
    if (this.pulledHistory.length === 0 || this.isGameOver) return false;
    const pinObj = this.pulledHistory.pop();
    pinObj.state = 'inserted';
    pinObj.group.position.copy(pinObj.originalPos);
    window.soundManager.playClick();
    return true;
  }

  showHint() {
    if (!this.currentLevelData || !this.currentLevelData.solution) return;
    const solution = this.currentLevelData.solution;
    // Find next pin in solution that is not pulled yet
    const nextPinId = solution.find(id => {
      const p = this.pins.find(pin => pin.config.id === id);
      return p && p.state === 'inserted';
    });

    if (!nextPinId) return;
    const pinObj = this.pins.find(p => p.config.id === nextPinId);
    if (!pinObj) return;

    this.createHintPointer(pinObj.knob.getWorldPosition(new THREE.Vector3()));
  }

  createHintPointer(targetWorldPos) {
    this.hideHint();
    const hintGroup = new THREE.Group();
    hintGroup.position.copy(targetWorldPos);
    hintGroup.position.z += 0.8;

    // Glowing golden 3D arrow pointing at pin
    const arrowMat = new THREE.MeshBasicMaterial({ color: 0xFFD166 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.4, 12), arrowMat);
    cone.rotation.x = Math.PI / 2;
    hintGroup.add(cone);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.35, 12), arrowMat);
    stem.rotation.x = Math.PI / 2;
    stem.position.z = 0.3;
    hintGroup.add(stem);

    this.scene.add(hintGroup);
    this.hintArrow = {
      group: hintGroup,
      baseZ: targetWorldPos.z + 0.8,
      time: 0
    };
  }

  hideHint() {
    if (this.hintArrow) {
      this.scene.remove(this.hintArrow.group);
      this.hintArrow = null;
    }
  }

  createSparkleEffect(x, y) {
    const count = 12;
    for (let i = 0; i < count; i++) {
      const geo = new THREE.SphereGeometry(0.06, 8, 8);
      const mat = new THREE.MeshBasicMaterial({ color: 0xFFF3B0 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, 0.2);
      this.scene.add(mesh);

      const angle = (i / count) * Math.PI * 2;
      const speed = 0.8 + Math.random() * 0.8;
      this.effects.push({
        mesh: mesh,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.4
      });
    }
  }

  createSteamEffect(x, y) {
    for (let i = 0; i < 8; i++) {
      const geo = new THREE.SphereGeometry(0.12, 8, 8);
      const mat = new THREE.MeshBasicMaterial({ color: 0xE0F7FA, transparent: true, opacity: 0.8 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x + (Math.random() - 0.5) * 0.4, y, 0.1);
      this.scene.add(mesh);

      this.effects.push({
        mesh: mesh,
        vx: (Math.random() - 0.5) * 0.5,
        vy: 1.2 + Math.random() * 0.8,
        life: 0.6
      });
    }
  }

  // MAIN PHYSICS & SIMULATION UPDATE
  update() {
    const delta = Math.min(0.05, this.clock.getDelta());

    // Update Hint arrow bounce
    if (this.hintArrow) {
      this.hintArrow.time += delta;
      this.hintArrow.group.position.z = this.hintArrow.baseZ + Math.sin(this.hintArrow.time * 8) * 0.2;
    }

    // Update visual particle effects
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const fx = this.effects[i];
      fx.life -= delta;
      fx.mesh.position.x += fx.vx * delta;
      fx.mesh.position.y += fx.vy * delta;
      fx.mesh.scale.multiplyScalar(0.95);

      if (fx.life <= 0) {
        this.scene.remove(fx.mesh);
        this.effects.splice(i, 1);
      }
    }

    if (!this.isLevelActive) return;

    // 1. Liquids simulation
    this.updateLiquids(delta);

    // 2. Boulders simulation
    this.updateBoulders(delta);

    // 3. Monsters update
    this.updateMonsters(delta);

    // 4. Animals navigation and hazard checks
    this.updateAnimals(delta);
  }

  updateLiquids(delta) {
    const gravity = -9.8;
    const particles = this.liquidParticles;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!p.isActive) continue;

      p.vy += gravity * delta * 0.4;
      p.x += p.vx * delta;
      p.y += p.vy * delta;

      // Floor & Wall boundaries
      if (p.x < -2.8) { p.x = -2.8; p.vx = Math.abs(p.vx) * 0.5; }
      if (p.x > 2.8) { p.x = 2.8; p.vx = -Math.abs(p.vx) * 0.5; }
      if (p.y < 0.2) { p.y = 0.2; p.vy = 0; p.vx *= 0.9; }

      // Check collision with inserted pins
      this.pins.forEach(pin => {
        if (pin.state === 'inserted') {
          const cfg = pin.config;
          if (cfg.type === 'horizontal') {
            const minX = cfg.x - cfg.length / 2;
            const maxX = cfg.x + cfg.length / 2;
            if (p.x >= minX && p.x <= maxX && p.y >= cfg.y - 0.15 && p.y <= cfg.y + 0.25) {
              p.y = cfg.y + 0.25;
              p.vy = 0;
              p.vx += (Math.random() - 0.5) * 0.2;
            }
          } else if (cfg.type === 'vertical') {
            const minY = cfg.y - cfg.length / 2;
            const maxY = cfg.y + cfg.length / 2;
            if (p.y >= minY && p.y <= maxY && Math.abs(p.x - cfg.x) < 0.25) {
              if (p.vx > 0) p.x = cfg.x - 0.25;
              else p.x = cfg.x + 0.25;
              p.vx = -p.vx * 0.5;
            }
          }
        }
      });

      // Extinguishing mechanic: Water meets Lava -> Turns into Solid Stone!
      if (p.type === 'water') {
        for (let j = 0; j < particles.length; j++) {
          const lava = particles[j];
          if (lava.isActive && lava.type === 'lava') {
            const dx = p.x - lava.x;
            const dy = p.y - lava.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 0.35) {
              // Transform into Solid Obsidian/Stone!
              p.isActive = false;
              lava.isActive = false;

              this.scene.remove(p.mesh);
              this.scene.remove(lava.mesh);

              this.createSteamEffect(p.x, p.y);
              window.soundManager.playLavaSizzle();

              // Spawn solid stone block at contact point
              const stoneGeo = new THREE.BoxGeometry(0.35, 0.35, 0.35);
              const stoneMat = new THREE.MeshLambertMaterial({ color: 0x424242 });
              const stoneMesh = new THREE.Mesh(stoneGeo, stoneMat);
              stoneMesh.position.set((p.x + lava.x) / 2, (p.y + lava.y) / 2, 0);
              this.scene.add(stoneMesh);

              this.solidStones.push({
                x: stoneMesh.position.x,
                y: stoneMesh.position.y,
                mesh: stoneMesh
              });
              break;
            }
          }
        }
      }

      p.mesh.position.set(p.x, p.y, 0);
    }
  }

  updateBoulders(delta) {
    const gravity = -9.8;
    this.boulders.forEach(b => {
      if (!b.isActive) return;

      b.vy += gravity * delta * 0.5;
      b.y += b.vy * delta;
      b.x += b.vx * delta;

      // Floor
      if (b.y < 0.2 + b.radius) {
        b.y = 0.2 + b.radius;
        b.vy = 0;
        b.vx *= 0.95;
      }

      // Check pin barrier
      this.pins.forEach(pin => {
        if (pin.state === 'inserted') {
          const cfg = pin.config;
          if (cfg.type === 'horizontal') {
            const minX = cfg.x - cfg.length / 2;
            const maxX = cfg.x + cfg.length / 2;
            if (b.x >= minX - b.radius && b.x <= maxX + b.radius && b.y >= cfg.y && b.y <= cfg.y + b.radius + 0.2) {
              b.y = cfg.y + b.radius + 0.1;
              b.vy = 0;
            }
          }
        }
      });

      // Roll against monsters -> crush monster!
      this.monsters.forEach(m => {
        if (m.isAlive) {
          const dist = Math.hypot(b.x - m.x, b.y - m.y);
          if (dist < b.radius + m.radius) {
            m.isAlive = false;
            this.scene.remove(m.group);
            window.soundManager.playBoulderCrush();
            this.createSparkleEffect(m.x, m.y);
          }
        }
      });

      // Roll mesh rotation
      b.mesh.rotation.z -= b.vx * 3 * delta;
      b.mesh.position.set(b.x, b.y, 0);
    });
  }

  updateMonsters(delta) {
    this.monsters.forEach(m => {
      if (!m.isAlive) return;
      // Gentle cute bounce
      m.group.position.y = m.y + Math.abs(Math.sin(performance.now() * 0.005)) * 0.1;

      // Lava hazard check against monsters
      this.liquidParticles.forEach(p => {
        if (p.isActive && p.type === 'lava') {
          const dist = Math.hypot(p.x - m.x, p.y - m.y);
          if (dist < m.radius + p.radius) {
            m.isAlive = false;
            this.scene.remove(m.group);
            window.soundManager.playLavaSizzle();
            this.createSteamEffect(m.x, m.y);
          }
        }
      });
    });
  }

  updateAnimals(delta) {
    if (this.isGameOver) return;
    const gravity = -9.8;
    let allSafe = true;

    this.animals.forEach(a => {
      if (!a.isAlive) return;

      // Update animal 3D model animation cycle
      a.character.update(delta);

      // Check pin barriers directly beneath animal
      let isSupported = false;
      this.pins.forEach(pin => {
        if (pin.state === 'inserted') {
          const cfg = pin.config;
          if (cfg.type === 'horizontal') {
            const minX = cfg.x - cfg.length / 2;
            const maxX = cfg.x + cfg.length / 2;
            if (a.x >= minX - 0.4 && a.x <= maxX + 0.4 && a.y >= cfg.y && a.y <= cfg.y + 0.8) {
              a.y = cfg.y + 0.65;
              a.vy = 0;
              isSupported = true;
            }
          }
        }
      });

      // Ground floor support
      if (a.y <= 0.6) {
        a.y = 0.6;
        a.vy = 0;
        isSupported = true;
      }

      // Apply gentle gravity if not supported
      if (!isSupported) {
        a.vy += gravity * delta * 0.6;
        a.y += a.vy * delta;
      }

      // Check path to exit: can animal walk towards exit?
      if (this.exitZone) {
        let isPathBlocked = false;
        // Check if any vertical pin is between animal.x and exit.x
        this.pins.forEach(pin => {
          if (pin.state === 'inserted' && pin.config.type === 'vertical') {
            const pinX = pin.config.x;
            const minX = Math.min(a.x, this.exitZone.x);
            const maxX = Math.max(a.x, this.exitZone.x);
            if (pinX > minX && pinX < maxX && Math.abs(a.y - pin.config.y) < 1.4) {
              isPathBlocked = true;
            }
          }
        });

        // If path is clear on the ground, walk towards exit!
        if (!isPathBlocked && isSupported) {
          const dir = Math.sign(this.exitZone.x - a.x);
          const distToExit = Math.abs(this.exitZone.x - a.x);

          if (distToExit > 0.2) {
            a.x += dir * 1.5 * delta;
            a.character.setAnimation('walk');
            a.character.group.rotation.y = (dir > 0) ? Math.PI / 2 : -Math.PI / 2;
          } else {
            // Reached exit safe zone!
            a.isSafe = true;
            a.character.setAnimation('rescued');
          }
        } else if (isSupported) {
          a.character.setAnimation('idle');
          a.character.group.rotation.y = 0;
        }
      }

      // HAZARD CHECKS: Lava, Spikes, Living Monsters
      // 1. Lava check
      this.liquidParticles.forEach(p => {
        if (p.isActive && p.type === 'lava') {
          const dist = Math.hypot(p.x - a.x, p.y - a.y);
          if (dist < a.radius + p.radius) {
            this.handleAnimalHurt(a, 'Terkena Lava!');
          }
        }
      });

      // 2. Monster check
      this.monsters.forEach(m => {
        if (m.isAlive) {
          const dist = Math.hypot(m.x - a.x, m.y - a.y);
          if (dist < a.radius + m.radius) {
            this.handleAnimalHurt(a, 'Tertangkap Monster!');
          }
        }
      });

      // 3. Spikes check
      this.spikes.forEach(s => {
        if (Math.abs(a.x - s.x) < s.width / 2 && a.y <= s.y + 0.3) {
          this.handleAnimalHurt(a, 'Terkena Duri Tajam!');
        }
      });

      a.character.group.position.set(a.x, a.y, 0);

      if (!a.isSafe) allSafe = false;
    });

    // Check Victory condition: all animals safe!
    if (allSafe && this.animals.length > 0 && !this.isGameOver) {
      this.isGameOver = true;
      this.handleVictory();
    }
  }

  handleAnimalHurt(animal, reason = 'Gagal!') {
    if (this.isGameOver) return;

    if (this.hasShield) {
      // Extra Heart / Shield absorbs the damage!
      this.hasShield = false;
      this.createSparkleEffect(animal.x, animal.y);
      window.soundManager.playStarSound(2);
      return;
    }

    this.isGameOver = true;
    animal.isAlive = false;
    animal.character.setAnimation('sleep');
    window.soundManager.playAnimalHurt();
    window.soundManager.playFailSound();

    if (this.callbacks.onFail) {
      setTimeout(() => {
        this.callbacks.onFail(reason);
      }, 700);
    }
  }

  handleVictory() {
    window.soundManager.playAnimalCheer(this.animals[0]?.character?.data?.id || 'cat');
    window.soundManager.playWinFanfare();
    
    // Celebration sparkles
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        this.createSparkleEffect(this.exitZone.x, this.exitZone.y + 0.8);
      }, i * 200);
    }

    if (this.callbacks.onWin) {
      setTimeout(() => {
        this.callbacks.onWin({
          level: this.currentLevelData.level,
          coins: this.currentLevelData.coins,
          stars: 3
        });
      }, 1000);
    }
  }
}

window.PuzzleEngine = PuzzleEngine;
