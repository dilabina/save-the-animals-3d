/**
 * Save The Animals - 3D Puzzle Adventure
 * 10 Cute 3D Animal Characters & Procedural Rigging/Animation System
 */

const ANIMAL_DATA = {
  cat: {
    id: 'cat',
    name: 'Mimi Si Kucing',
    species: 'Kucing Lucu',
    emoji: '🐱',
    colorName: 'Pastel Peach',
    description: 'Kucing lincah penyuka susu hangat dan suka tidur di tempat yang empuk.',
    habitat: 'Green Forest',
    baseColor: 0xFFA07A,
    bellyColor: 0xFFF5EE,
    earColor: 0xFFB6C1,
    noseColor: 0xFF69B4,
    eyeColor: 0x2E8B57,
    scale: 1.0,
    voice: 'cat'
  },
  rabbit: {
    id: 'rabbit',
    name: 'Cici Si Kelinci',
    species: 'Kelinci Putih',
    emoji: '🐰',
    colorName: 'Snow White & Pink',
    description: 'Kelinci imut dengan telinga panjang yang sangat suka melompat-lompat riang.',
    habitat: 'Green Forest',
    baseColor: 0xFFFAFA,
    bellyColor: 0xFFFFFF,
    earColor: 0xFFB6C1,
    noseColor: 0xFF69B4,
    eyeColor: 0x4169E1,
    scale: 0.95,
    voice: 'rabbit'
  },
  panda: {
    id: 'panda',
    name: 'Bao Bao Si Panda',
    species: 'Panda Gemoy',
    emoji: '🐼',
    colorName: 'Monochrome Pastel',
    description: 'Panda gembul pemalas tapi sangat setia kawan dan hobi memeluk bambu manis.',
    habitat: 'Green Forest',
    baseColor: 0xF5F5F5,
    bellyColor: 0x2F3542,
    earColor: 0x2F3542,
    noseColor: 0x2F3542,
    eyeColor: 0x1E272E,
    scale: 1.15,
    voice: 'panda'
  },
  dog: {
    id: 'dog',
    name: 'Lucky Si Puppy',
    species: 'Anak Anjing Ceria',
    emoji: '🐶',
    colorName: 'Caramel Gold',
    description: 'Anak anjing setia yang selalu menggoyangkan ekornya saat melihat teman baru.',
    habitat: 'Green Forest',
    baseColor: 0xEDC988,
    bellyColor: 0xFFF8DC,
    earColor: 0xD4A373,
    noseColor: 0x3E2723,
    eyeColor: 0x3E2723,
    scale: 1.0,
    voice: 'dog'
  },
  bear: {
    id: 'bear',
    name: 'Koda Si Beruang',
    species: 'Beruang Madu',
    emoji: '🐻',
    colorName: 'Honey Brown',
    description: 'Beruang bertubuh hangat yang selalu siap memberi pelukan beruang terbaik.',
    habitat: 'Frozen Land',
    baseColor: 0xB08968,
    bellyColor: 0xE6CCB2,
    earColor: 0x7F5539,
    noseColor: 0x4A2810,
    eyeColor: 0x3E2723,
    scale: 1.25,
    voice: 'bear'
  },
  fox: {
    id: 'fox',
    name: 'Rusty Si Rubah',
    species: 'Rubah Cerdik',
    emoji: '🦊',
    colorName: 'Coral Amber',
    description: 'Rubah cerdas berekor lebat berujung salju yang mahir menemukan jalan rahasia.',
    habitat: 'Frozen Land',
    baseColor: 0xE76F51,
    bellyColor: 0xF4F1DE,
    earColor: 0x264653,
    noseColor: 0x1D3557,
    eyeColor: 0x2A9D8F,
    scale: 1.05,
    voice: 'fox'
  },
  penguin: {
    id: 'penguin',
    name: 'Pippo Si Penguin',
    species: 'Penguin Es',
    emoji: '🐧',
    colorName: 'Navy & Bright Orange',
    description: 'Penguin pemberani penyuka seluncur es dengan sayap kecil yang menggemaskan.',
    habitat: 'Frozen Land',
    baseColor: 0x2C3E50,
    bellyColor: 0xECF0F1,
    earColor: 0x34495E,
    noseColor: 0xF39C12,
    eyeColor: 0x1B2631,
    scale: 0.95,
    voice: 'penguin'
  },
  koala: {
    id: 'koala',
    name: 'Mochi Si Koala',
    species: 'Koala Lucu',
    emoji: '🐨',
    colorName: 'Lavender Slate',
    description: 'Koala lembut pencinta tidur siang yang doyan memeluk dahan pohon eukaliptus.',
    habitat: 'Candy Valley',
    baseColor: 0x95A5A6,
    bellyColor: 0xBDC3C7,
    earColor: 0xECF0F1,
    noseColor: 0x2C3E50,
    eyeColor: 0x34495E,
    scale: 1.0,
    voice: 'koala'
  },
  hamster: {
    id: 'hamster',
    name: 'Nugget Si Hamster',
    species: 'Hamster Bulat',
    emoji: '🐹',
    colorName: 'Butter Cream',
    description: 'Hamster bulat gembul dengan pipi tembem tempat menyimpan biji bunga matahari.',
    habitat: 'Candy Valley',
    baseColor: 0xF4A261,
    bellyColor: 0xFFE8D6,
    earColor: 0xFFB4A2,
    noseColor: 0xE76F51,
    eyeColor: 0x2F3542,
    scale: 0.8,
    voice: 'hamster'
  },
  deer: {
    id: 'deer',
    name: 'Bambi Si Rusa',
    species: 'Rusa Bintik',
    emoji: '🦌',
    colorName: 'Soft Fawn',
    description: 'Rusa anggun dengan mata bulat yang bening dan tanduk muda yang elok.',
    habitat: 'Magic Island',
    baseColor: 0xDDA15E,
    bellyColor: 0xFEFAE0,
    earColor: 0xBC6C25,
    noseColor: 0x606C38,
    eyeColor: 0x283618,
    scale: 1.15,
    voice: 'deer'
  }
};

class AnimalCharacter {
  constructor(animalId = 'cat') {
    this.data = ANIMAL_DATA[animalId] || ANIMAL_DATA.cat;
    this.group = new THREE.Group();
    this.parts = {};
    this.animState = 'idle'; // 'idle', 'walk', 'jump', 'happy', 'sleep', 'rescued'
    this.time = 0;
    this.buildModel();
  }

  buildModel() {
    const d = this.data;
    const matBase = new THREE.MeshLambertMaterial({ color: d.baseColor });
    const matBelly = new THREE.MeshLambertMaterial({ color: d.bellyColor });
    const matEarInner = new THREE.MeshLambertMaterial({ color: d.earColor });
    const matNose = new THREE.MeshLambertMaterial({ color: d.noseColor });
    const matEye = new THREE.MeshLambertMaterial({ color: d.eyeColor });
    const matWhite = new THREE.MeshLambertMaterial({ color: 0xFFFFFF });
    const matBlush = new THREE.MeshLambertMaterial({ color: 0xFF9AA2, transparent: true, opacity: 0.75 });

    // Root node
    const root = new THREE.Group();
    this.parts.root = root;
    this.group.add(root);

    // 1. Body (Chubby rounded sphere/capsule)
    let bodyGeo;
    if (d.id === 'hamster' || d.id === 'panda') {
      bodyGeo = new THREE.SphereGeometry(0.7, 16, 16);
    } else if (d.id === 'penguin') {
      bodyGeo = new THREE.CylinderGeometry(0.5, 0.65, 1.1, 16);
    } else {
      bodyGeo = new THREE.SphereGeometry(0.65, 16, 16);
    }
    const body = new THREE.Mesh(bodyGeo, matBase);
    body.position.y = 0.75;
    body.castShadow = true;
    body.receiveShadow = true;
    root.add(body);
    this.parts.body = body;

    // Belly patch
    const bellyGeo = new THREE.SphereGeometry(0.45, 16, 16);
    const belly = new THREE.Mesh(bellyGeo, matBelly);
    belly.position.set(0, -0.05, 0.3);
    belly.scale.set(0.9, 1.1, 0.5);
    body.add(belly);

    // 2. Head
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.25, 0.1);
    root.add(headGroup);
    this.parts.head = headGroup;

    const headGeo = new THREE.SphereGeometry(0.6, 16, 16);
    const headMesh = new THREE.Mesh(headGeo, matBase);
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // 3. Eyes (Cute big anime/cartoon glossy eyes with sparkle)
    const eyeRadius = 0.11;
    const eyeGeo = new THREE.SphereGeometry(eyeRadius, 12, 12);
    
    // Left eye
    const leftEye = new THREE.Mesh(eyeGeo, matEye);
    leftEye.position.set(-0.22, 0.05, 0.52);
    leftEye.scale.set(1, 1.2, 0.5);
    headGroup.add(leftEye);
    this.parts.leftEye = leftEye;

    // Left eye sparkle
    const sparkleGeo = new THREE.SphereGeometry(0.04, 8, 8);
    const leftSparkle = new THREE.Mesh(sparkleGeo, matWhite);
    leftSparkle.position.set(-0.19, 0.09, 0.55);
    headGroup.add(leftSparkle);

    // Right eye
    const rightEye = new THREE.Mesh(eyeGeo, matEye);
    rightEye.position.set(0.22, 0.05, 0.52);
    rightEye.scale.set(1, 1.2, 0.5);
    headGroup.add(rightEye);
    this.parts.rightEye = rightEye;

    // Right eye sparkle
    const rightSparkle = new THREE.Mesh(sparkleGeo, matWhite);
    rightSparkle.position.set(0.25, 0.09, 0.55);
    headGroup.add(rightSparkle);

    // Panda eye black patches
    if (d.id === 'panda') {
      const patchGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const patchMat = new THREE.MeshLambertMaterial({ color: 0x222222 });
      const leftPatch = new THREE.Mesh(patchGeo, patchMat);
      leftPatch.position.set(-0.22, 0.05, 0.48);
      leftPatch.scale.set(1.2, 1.3, 0.4);
      headGroup.add(leftPatch);

      const rightPatch = new THREE.Mesh(patchGeo, patchMat);
      rightPatch.position.set(0.22, 0.05, 0.48);
      rightPatch.scale.set(1.2, 1.3, 0.4);
      headGroup.add(rightPatch);
    }

    // Cute blush cheeks
    const blushGeo = new THREE.SphereGeometry(0.1, 10, 10);
    const leftBlush = new THREE.Mesh(blushGeo, matBlush);
    leftBlush.position.set(-0.38, -0.08, 0.45);
    leftBlush.scale.set(1.2, 0.7, 0.4);
    headGroup.add(leftBlush);

    const rightBlush = new THREE.Mesh(blushGeo, matBlush);
    rightBlush.position.set(0.38, -0.08, 0.45);
    rightBlush.scale.set(1.2, 0.7, 0.4);
    headGroup.add(rightBlush);

    // Cute Snout / Nose / Beak
    if (d.id === 'penguin') {
      // Golden beak
      const beakGeo = new THREE.ConeGeometry(0.14, 0.35, 12);
      const beakMat = new THREE.MeshLambertMaterial({ color: 0xF39C12 });
      const beak = new THREE.Mesh(beakGeo, beakMat);
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, -0.04, 0.65);
      headGroup.add(beak);
    } else {
      // Rounded cute muzzle
      const snoutGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const snout = new THREE.Mesh(snoutGeo, matBelly);
      snout.position.set(0, -0.1, 0.5);
      snout.scale.set(1.2, 0.8, 0.8);
      headGroup.add(snout);

      // Nose button
      const noseGeo = new THREE.SphereGeometry(0.07, 8, 8);
      const nose = new THREE.Mesh(noseGeo, matNose);
      nose.position.set(0, -0.05, 0.63);
      headGroup.add(nose);
    }

    // 4. Ears / Antlers / Accessories by Animal Type
    this.buildEars(headGroup, matBase, matEarInner, matBelly);

    // 5. Limbs (Paws & Legs)
    this.buildLimbs(root, matBase, matBelly);

    // 6. Tail
    this.buildTail(body, matBase, matBelly);

    // Scale whole character
    this.group.scale.setScalar(d.scale || 1.0);
  }

  buildEars(headGroup, matBase, matEarInner, matBelly) {
    const id = this.data.id;
    if (id === 'cat' || id === 'fox') {
      // Pointed ears
      const earGeo = new THREE.ConeGeometry(0.2, 0.4, 8);
      const innerEarGeo = new THREE.ConeGeometry(0.12, 0.28, 8);

      const leftEar = new THREE.Mesh(earGeo, matBase);
      leftEar.position.set(-0.35, 0.5, 0);
      leftEar.rotation.z = 0.25;
      leftEar.rotation.x = -0.15;
      headGroup.add(leftEar);
      this.parts.leftEar = leftEar;

      const leftEarIn = new THREE.Mesh(innerEarGeo, matEarInner);
      leftEarIn.position.set(0, -0.02, 0.08);
      leftEar.add(leftEarIn);

      const rightEar = new THREE.Mesh(earGeo, matBase);
      rightEar.position.set(0.35, 0.5, 0);
      rightEar.rotation.z = -0.25;
      rightEar.rotation.x = -0.15;
      headGroup.add(rightEar);
      this.parts.rightEar = rightEar;

      const rightEarIn = new THREE.Mesh(innerEarGeo, matEarInner);
      rightEarIn.position.set(0, -0.02, 0.08);
      rightEar.add(rightEarIn);
    } else if (id === 'rabbit') {
      // Long floppy cute rabbit ears
      const earGeo = new THREE.CylinderGeometry(0.1, 0.16, 0.85, 12);
      const innerGeo = new THREE.CylinderGeometry(0.06, 0.1, 0.75, 12);

      const leftEar = new THREE.Mesh(earGeo, matBase);
      leftEar.position.set(-0.25, 0.75, -0.05);
      leftEar.rotation.z = 0.18;
      leftEar.rotation.x = -0.2;
      headGroup.add(leftEar);
      this.parts.leftEar = leftEar;

      const leftIn = new THREE.Mesh(innerGeo, matEarInner);
      leftIn.position.set(0, 0, 0.05);
      leftEar.add(leftIn);

      const rightEar = new THREE.Mesh(earGeo, matBase);
      rightEar.position.set(0.25, 0.75, -0.05);
      rightEar.rotation.z = -0.18;
      rightEar.rotation.x = -0.2;
      headGroup.add(rightEar);
      this.parts.rightEar = rightEar;

      const rightIn = new THREE.Mesh(innerGeo, matEarInner);
      rightIn.position.set(0, 0, 0.05);
      rightEar.add(rightIn);
    } else if (id === 'dog') {
      // Floppy dropped ears
      const earGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const leftEar = new THREE.Mesh(earGeo, matEarInner);
      leftEar.position.set(-0.45, 0.15, 0.05);
      leftEar.scale.set(0.7, 1.6, 0.8);
      leftEar.rotation.z = -0.3;
      headGroup.add(leftEar);
      this.parts.leftEar = leftEar;

      const rightEar = new THREE.Mesh(earGeo, matEarInner);
      rightEar.position.set(0.45, 0.15, 0.05);
      rightEar.scale.set(0.7, 1.6, 0.8);
      rightEar.rotation.z = 0.3;
      headGroup.add(rightEar);
      this.parts.rightEar = rightEar;
    } else if (id === 'panda' || id === 'bear' || id === 'hamster') {
      // Round teddy-bear ears
      const earGeo = new THREE.SphereGeometry(0.18, 12, 12);
      const leftEar = new THREE.Mesh(earGeo, matEarInner);
      leftEar.position.set(-0.42, 0.42, 0);
      headGroup.add(leftEar);
      this.parts.leftEar = leftEar;

      const rightEar = new THREE.Mesh(earGeo, matEarInner);
      rightEar.position.set(0.42, 0.42, 0);
      headGroup.add(rightEar);
      this.parts.rightEar = rightEar;
    } else if (id === 'koala') {
      // Big fluffy circular koala ears
      const earGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.1, 16);
      const leftEar = new THREE.Mesh(earGeo, matBase);
      leftEar.position.set(-0.48, 0.35, 0);
      leftEar.rotation.x = Math.PI / 2;
      leftEar.rotation.z = 0.3;
      headGroup.add(leftEar);
      this.parts.leftEar = leftEar;

      const rightEar = new THREE.Mesh(earGeo, matBase);
      rightEar.position.set(0.48, 0.35, 0);
      rightEar.rotation.x = Math.PI / 2;
      rightEar.rotation.z = -0.3;
      headGroup.add(rightEar);
      this.parts.rightEar = rightEar;
    } else if (id === 'deer') {
      // Cute deer ears and baby antlers
      const earGeo = new THREE.ConeGeometry(0.15, 0.4, 8);
      const leftEar = new THREE.Mesh(earGeo, matBase);
      leftEar.position.set(-0.35, 0.4, 0);
      leftEar.rotation.z = 0.6;
      headGroup.add(leftEar);
      this.parts.leftEar = leftEar;

      const rightEar = new THREE.Mesh(earGeo, matBase);
      rightEar.position.set(0.35, 0.4, 0);
      rightEar.rotation.z = -0.6;
      headGroup.add(rightEar);
      this.parts.rightEar = rightEar;

      // Antlers
      const antlerMat = new THREE.MeshLambertMaterial({ color: 0x8D6E63 });
      const mainAntler = new THREE.CylinderGeometry(0.04, 0.05, 0.4, 8);
      const leftAntler = new THREE.Mesh(mainAntler, antlerMat);
      leftAntler.position.set(-0.18, 0.6, 0.05);
      leftAntler.rotation.z = 0.25;
      headGroup.add(leftAntler);

      const rightAntler = new THREE.Mesh(mainAntler, antlerMat);
      rightAntler.position.set(0.18, 0.6, 0.05);
      rightAntler.rotation.z = -0.25;
      headGroup.add(rightAntler);
    }
  }

  buildLimbs(root, matBase, matBelly) {
    const id = this.data.id;
    const limbMat = (id === 'panda') ? new THREE.MeshLambertMaterial({ color: 0x2F3542 }) : matBase;
    const pawGeo = new THREE.SphereGeometry(0.16, 10, 10);

    // Front/Upper limbs (arms)
    const armL = new THREE.Group();
    armL.position.set(-0.48, 0.8, 0.2);
    root.add(armL);
    this.parts.armL = armL;

    const armMeshL = new THREE.Mesh(pawGeo, limbMat);
    armMeshL.scale.set(0.9, 1.2, 1.1);
    armL.add(armMeshL);

    const armR = new THREE.Group();
    armR.position.set(0.48, 0.8, 0.2);
    root.add(armR);
    this.parts.armR = armR;

    const armMeshR = new THREE.Mesh(pawGeo, limbMat);
    armMeshR.scale.set(0.9, 1.2, 1.1);
    armR.add(armMeshR);

    // Feet / Legs
    const footGeo = new THREE.SphereGeometry(0.18, 10, 10);
    const footMat = (id === 'penguin') ? new THREE.MeshLambertMaterial({ color: 0xF39C12 }) : limbMat;

    const legL = new THREE.Group();
    legL.position.set(-0.3, 0.18, 0.05);
    root.add(legL);
    this.parts.legL = legL;

    const footMeshL = new THREE.Mesh(footGeo, footMat);
    footMeshL.scale.set(1.0, 0.65, 1.4);
    legL.add(footMeshL);

    const legR = new THREE.Group();
    legR.position.set(0.3, 0.18, 0.05);
    root.add(legR);
    this.parts.legR = legR;

    const footMeshR = new THREE.Mesh(footGeo, footMat);
    footMeshR.scale.set(1.0, 0.65, 1.4);
    legR.add(footMeshR);
  }

  buildTail(body, matBase, matBelly) {
    const id = this.data.id;
    const tailGroup = new THREE.Group();
    tailGroup.position.set(0, -0.15, -0.55);
    body.add(tailGroup);
    this.parts.tail = tailGroup;

    if (id === 'cat' || id === 'fox') {
      const tailGeo = (id === 'fox') ? new THREE.ConeGeometry(0.22, 0.7, 10) : new THREE.CylinderGeometry(0.08, 0.1, 0.6, 8);
      const tailMesh = new THREE.Mesh(tailGeo, matBase);
      tailMesh.rotation.x = -Math.PI / 3;
      tailMesh.position.set(0, 0.25, -0.2);
      tailGroup.add(tailMesh);
    } else if (id === 'rabbit' || id === 'hamster') {
      const pomPom = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 10), matBelly);
      tailGroup.add(pomPom);
    } else {
      const tailMesh = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), matBase);
      tailGroup.add(tailMesh);
    }
  }

  setAnimation(animName) {
    this.animState = animName;
    this.time = 0;
  }

  update(delta = 0.016) {
    this.time += delta;
    const t = this.time;
    const parts = this.parts;

    if (!parts.root) return;

    // Reset default transforms slightly
    parts.root.position.y = 0;
    parts.root.rotation.set(0, 0, 0);

    switch (this.animState) {
      case 'idle': {
        // Gentle breathing bounce
        const breath = Math.sin(t * 3) * 0.03;
        parts.body.scale.set(1 + breath, 1 - breath * 0.5, 1 + breath);
        parts.head.position.y = 1.25 + breath * 0.5;

        // Subtle tail wag
        if (parts.tail) {
          parts.tail.rotation.y = Math.sin(t * 4) * 0.25;
        }

        // Occasional cute ear twitch
        if (parts.leftEar && parts.rightEar) {
          const earTwitch = Math.sin(t * 6) > 0.8 ? Math.sin(t * 20) * 0.15 : 0;
          parts.leftEar.rotation.x = -0.15 + earTwitch;
          parts.rightEar.rotation.x = -0.15 - earTwitch;
        }

        // Blink animation
        if (parts.leftEye && parts.rightEye) {
          const blink = Math.sin(t * 1.5) > 0.95 ? 0.1 : 1.2;
          parts.leftEye.scale.y = blink;
          parts.rightEye.scale.y = blink;
        }
        break;
      }

      case 'walk': {
        // Bouncy walking cycle
        const walkSpeed = 10;
        const bounce = Math.abs(Math.sin(t * walkSpeed)) * 0.1;
        parts.root.position.y = bounce;
        parts.head.rotation.z = Math.sin(t * walkSpeed) * 0.08;

        // Alternating legs and arms
        if (parts.legL && parts.legR) {
          parts.legL.rotation.x = Math.sin(t * walkSpeed) * 0.45;
          parts.legR.rotation.x = -Math.sin(t * walkSpeed) * 0.45;
        }
        if (parts.armL && parts.armR) {
          parts.armL.rotation.x = -Math.sin(t * walkSpeed) * 0.4;
          parts.armR.rotation.x = Math.sin(t * walkSpeed) * 0.4;
        }
        if (parts.tail) {
          parts.tail.rotation.y = Math.sin(t * walkSpeed) * 0.4;
        }
        break;
      }

      case 'jump': {
        // Jumping up and down with anticipation
        const jumpCycle = (t * 4) % (Math.PI * 2);
        const jumpY = Math.max(0, Math.sin(jumpCycle) * 0.6);
        parts.root.position.y = jumpY;

        if (jumpY > 0.1) {
          // In the air
          if (parts.armL) parts.armL.rotation.z = -0.6;
          if (parts.armR) parts.armR.rotation.z = 0.6;
        } else {
          // Landing squash
          parts.body.scale.set(1.15, 0.85, 1.15);
        }
        break;
      }

      case 'happy': {
        // Excited celebration dance with spin and double hop
        const hop = Math.abs(Math.sin(t * 8)) * 0.35;
        parts.root.position.y = hop;
        parts.root.rotation.y = Math.sin(t * 6) * 0.4;

        if (parts.armL && parts.armR) {
          parts.armL.rotation.z = -1.2 + Math.sin(t * 12) * 0.3;
          parts.armR.rotation.z = 1.2 - Math.sin(t * 12) * 0.3;
        }
        if (parts.head) {
          parts.head.rotation.z = Math.sin(t * 8) * 0.15;
        }
        if (parts.tail) {
          parts.tail.rotation.y = Math.sin(t * 14) * 0.5;
        }
        break;
      }

      case 'sleep': {
        // Curled down peaceful slumber
        parts.root.position.y = -0.2;
        parts.root.rotation.x = 0.3;
        const zzzBreath = Math.sin(t * 2) * 0.04;
        parts.body.scale.set(1 + zzzBreath, 0.95 - zzzBreath, 1 + zzzBreath);

        if (parts.leftEye && parts.rightEye) {
          // Closed eyes
          parts.leftEye.scale.y = 0.15;
          parts.rightEye.scale.y = 0.15;
        }
        break;
      }

      case 'rescued': {
        // Triumphant continuous cheering jump and pirouette!
        const rescueCycle = t * 6;
        parts.root.position.y = Math.abs(Math.sin(rescueCycle)) * 0.5;
        parts.root.rotation.y += delta * 3;

        if (parts.armL && parts.armR) {
          parts.armL.rotation.z = -1.4 + Math.sin(t * 10) * 0.2;
          parts.armR.rotation.z = 1.4 - Math.sin(t * 10) * 0.2;
        }
        if (parts.head) {
          parts.head.rotation.x = -0.15; // looking up happily
        }
        break;
      }
    }
  }
}

window.ANIMAL_DATA = ANIMAL_DATA;
window.AnimalCharacter = AnimalCharacter;
