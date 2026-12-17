/**
 * Save The Animals - 3D Puzzle Adventure
 * 30 Solvable Pin Rescue Levels across 5 Worlds
 */

const WORLDS_DATA = [
  {
    id: 1,
    name: 'Green Forest',
    title: 'Hutan Hijau Fantasi',
    themeColor: '#B4F8C8',
    bgColor: 0xDCEDC8,
    ambientColor: 0x81C784,
    description: 'Hutan damai penuh dedaunan pastel tempat para hewan kecil mengawali petualangan.',
    levels: [1, 2, 3, 4, 5, 6]
  },
  {
    id: 2,
    name: 'Frozen Land',
    title: 'Dunia Es Abadi',
    themeColor: '#A0D8EF',
    bgColor: 0xE1F5FE,
    ambientColor: 0x81D4FA,
    description: 'Negeri salju berkilau dengan kristal es dan danau beku yang menantang.',
    levels: [7, 8, 9, 10, 11, 12]
  },
  {
    id: 3,
    name: 'Candy Valley',
    title: 'Lembah Permen Manis',
    themeColor: '#FFB6C1',
    bgColor: 0xFCE4EC,
    ambientColor: 0xF48FB1,
    description: 'Lembah manis warna-warni penuh bukit jelly, permen lolipop, dan goblin nakal.',
    levels: [13, 14, 15, 16, 17, 18]
  },
  {
    id: 4,
    name: 'Desert World',
    title: 'Gurun Pasir Emas',
    themeColor: '#FFEAA7',
    bgColor: 0xFFF3E0,
    ambientColor: 0xFFB74D,
    description: 'Hamparan gurun pasir hangat dengan piramida kuno dan lorong rahasia berpintu emas.',
    levels: [19, 20, 21, 22, 23, 24]
  },
  {
    id: 5,
    name: 'Magic Island',
    title: 'Pulau Keajaiban',
    themeColor: '#E6E6FA',
    bgColor: 0xEDE7F6,
    ambientColor: 0xB39DDB,
    description: 'Pulau terapung mistis dengan batu sihir bercahaya dan tantangan teka-teki puncak.',
    levels: [25, 26, 27, 28, 29, 30]
  }
];

// Helper to define levels cleanly
const LEVELS = [
  // --- WORLD 1: GREEN FOREST (Levels 1-6) ---
  {
    level: 1,
    world: 1,
    name: 'Langkah Pertama',
    goal: 'Tarik pin untuk membebaskan Si Kucing!',
    coins: 50,
    animal: { type: 'cat', x: -1.2, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'vertical', x: 0.5, y: 1.2, length: 2.6, dir: 'up', label: '1' }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    liquids: [],
    solution: ['pin_1'],
    hint: 'Sentuh atau geser pin ke atas untuk membuka jalan Mimi!'
  },
  {
    level: 2,
    world: 1,
    name: 'Jalur Aman',
    goal: 'Pilih pin yang tepat agar Kucing selamat!',
    coins: 60,
    animal: { type: 'cat', x: -1.4, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'vertical', x: -0.2, y: 1.2, length: 2.6, dir: 'up', label: 'A' },
      { id: 'pin_2', type: 'vertical', x: 1.2, y: 1.2, length: 2.6, dir: 'up', label: 'B' }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Tarik pin A terlebih dahulu, kemudian tarik pin B untuk membuka jalan keluar.'
  },
  {
    level: 3,
    world: 1,
    name: 'Kelinci Ceria',
    goal: 'Buka jalan untuk Cici Si Kelinci!',
    coins: 70,
    animal: { type: 'rabbit', x: -1.6, y: 3.2 },
    exit: { x: 2.0, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: -1.2, y: 2.3, length: 2.2, dir: 'left', label: '1' },
      { id: 'pin_2', type: 'vertical', x: 0.6, y: 1.2, length: 2.5, dir: 'up', label: '2' }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Tarik pin 1 horizontal di bawah kelinci, lalu buka gerbang pin 2!'
  },
  {
    level: 4,
    world: 1,
    name: 'Batu Penyelamat',
    goal: 'Gunakan batu untuk menimbun jurang duri!',
    coins: 80,
    animal: { type: 'dog', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.2, y: 3.2, length: 2.0, dir: 'right', label: 'Batu' },
      { id: 'pin_2', type: 'vertical', x: -0.6, y: 1.2, length: 2.5, dir: 'up', label: 'Jalan' }
    ],
    boulders: [
      { id: 'b_1', x: 0.2, y: 4.2, r: 0.45 }
    ],
    spikes: [
      { x: 0.2, y: 0.2, width: 1.2 }
    ],
    monsters: [],
    liquids: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Jatuhkan batu lebih dulu untuk menutupi duri, baru bebaskan anak anjing!'
  },
  {
    level: 5,
    world: 1,
    name: 'Bao Bao & Air Segar',
    goal: 'Alirkan air ke penampungan dan selamatkan Panda!',
    coins: 90,
    animal: { type: 'panda', x: -1.5, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.6, y: 3.4, length: 2.2, dir: 'right', label: '1' },
      { id: 'pin_2', type: 'vertical', x: -0.4, y: 1.2, length: 2.5, dir: 'up', label: '2' }
    ],
    liquids: [
      { type: 'water', count: 18, x: 0.6, y: 4.2 }
    ],
    boulders: [],
    spikes: [],
    monsters: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Buka pin air agar mengalir ke bawah, lalu buka pin pelindung Panda.'
  },
  {
    level: 6,
    world: 1,
    name: 'Gerbang Hutan',
    goal: 'Buka ketiga kunci gerbang secara berurutan!',
    coins: 100,
    animal: { type: 'panda', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'vertical', x: -0.8, y: 1.2, length: 2.4, dir: 'up', label: 'A' },
      { id: 'pin_2', type: 'vertical', x: 0.2, y: 1.2, length: 2.4, dir: 'up', label: 'B' },
      { id: 'pin_3', type: 'vertical', x: 1.2, y: 1.2, length: 2.4, dir: 'up', label: 'C' }
    ],
    boulders: [],
    spikes: [],
    monsters: [],
    liquids: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Buka pin A, lalu pin B, dan terakhir pin C menuju pintu keluar.'
  },

  // --- WORLD 2: FROZEN LAND (Levels 7-12) ---
  {
    level: 7,
    world: 2,
    name: 'Padamkan Lava',
    goal: 'Gunakan air dingin untuk membekukan lava berbahaya!',
    coins: 110,
    animal: { type: 'bear', x: -1.6, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.5, y: 4.0, length: 2.2, dir: 'right', label: 'Air' },
      { id: 'pin_2', type: 'vertical', x: -0.4, y: 1.2, length: 2.5, dir: 'up', label: 'Beruang' }
    ],
    liquids: [
      { type: 'water', count: 20, x: 0.5, y: 4.8 },
      { type: 'lava', count: 14, x: 0.5, y: 1.0 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Lepaskan air di atas lava! Air akan mendinginkan lava menjadi batu obsidian padat.'
  },
  {
    level: 8,
    world: 2,
    name: 'Penguin di Atas Es',
    goal: 'Padamkan lava sebelum membiarkan Penguin meluncur!',
    coins: 120,
    animal: { type: 'penguin', x: -1.6, y: 3.5 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.6, y: 4.2, length: 2.0, dir: 'right', label: 'Air' },
      { id: 'pin_2', type: 'horizontal', x: -1.4, y: 2.3, length: 2.0, dir: 'left', label: 'Penguin' },
      { id: 'pin_3', type: 'vertical', x: 1.2, y: 1.2, length: 2.5, dir: 'up', label: 'Exit' }
    ],
    liquids: [
      { type: 'water', count: 18, x: 0.6, y: 5.0 },
      { type: 'lava', count: 14, x: 0.6, y: 0.8 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Padamkan lava di bawah terlebih dahulu, lalu turunkan penguin!'
  },
  {
    level: 9,
    world: 2,
    name: 'Rubah Waspada',
    goal: 'Gunakan batu untuk menyumbat aliran lava panas!',
    coins: 130,
    animal: { type: 'fox', x: -1.7, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.2, y: 3.6, length: 2.0, dir: 'left', label: 'Batu' },
      { id: 'pin_2', type: 'vertical', x: -0.6, y: 1.2, length: 2.5, dir: 'up', label: 'Rubah' }
    ],
    boulders: [
      { id: 'b_1', x: 0.2, y: 4.4, r: 0.45 }
    ],
    liquids: [
      { type: 'lava', count: 14, x: 1.5, y: 2.5 }
    ],
    spikes: [],
    monsters: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Jatuhkan batu ke ceruk penahan lava, lalu buka pintu untuk Rubah.'
  },
  {
    level: 10,
    world: 2,
    name: 'Danau Beku & Api',
    goal: 'Campurkan dua elemen untuk membuka jembatan!',
    coins: 140,
    animal: { type: 'bear', x: -1.6, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'vertical', x: 0.4, y: 3.5, length: 2.2, dir: 'up', label: 'Pisah' },
      { id: 'pin_2', type: 'horizontal', x: 0.6, y: 2.4, length: 2.4, dir: 'right', label: 'Tahan' },
      { id: 'pin_3', type: 'vertical', x: -0.5, y: 1.2, length: 2.5, dir: 'up', label: 'Beruang' }
    ],
    liquids: [
      { type: 'water', count: 18, x: -0.2, y: 4.5 },
      { type: 'lava', count: 16, x: 1.0, y: 4.5 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Buka pin pemisah agar air dan lava menyatu menjadi batu, lalu jatuhkan batunya!'
  },
  {
    level: 11,
    world: 2,
    name: 'Luncuran Salju',
    goal: 'Giring Pippo meluncur melewati rintangan!',
    coins: 150,
    animal: { type: 'penguin', x: -1.5, y: 3.6 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.5, y: 4.2, length: 2.0, dir: 'right', label: 'Air' },
      { id: 'pin_2', type: 'horizontal', x: -1.4, y: 2.5, length: 2.0, dir: 'left', label: 'Luncur' },
      { id: 'pin_3', type: 'vertical', x: 0.8, y: 1.2, length: 2.5, dir: 'up', label: 'Pintu' }
    ],
    liquids: [
      { type: 'water', count: 20, x: 0.5, y: 5.0 },
      { type: 'lava', count: 15, x: 0.5, y: 0.8 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Tarik pin air terlebih dahulu, biarkan lava padam, lalu tarik pin luncur.'
  },
  {
    level: 12,
    world: 2,
    name: 'Kastil Es Salju',
    goal: 'Selesaikan teka-teki 4 pin di istana es!',
    coins: 160,
    animal: { type: 'fox', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.2, y: 4.0, length: 2.0, dir: 'right', label: 'Air' },
      { id: 'pin_2', type: 'horizontal', x: 0.2, y: 2.4, length: 2.0, dir: 'left', label: 'Lava' },
      { id: 'pin_3', type: 'vertical', x: -0.6, y: 1.2, length: 2.5, dir: 'up', label: 'Rubah' },
      { id: 'pin_4', type: 'vertical', x: 1.2, y: 1.2, length: 2.5, dir: 'up', label: 'Keluar' }
    ],
    liquids: [
      { type: 'water', count: 20, x: 0.2, y: 4.8 },
      { type: 'lava', count: 16, x: 0.2, y: 3.2 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3', 'pin_4'],
    hint: 'Guyur lava dengan air, jatuhkan batu obsidian padat, lalu buka gerbang Rubah.'
  },

  // --- WORLD 3: CANDY VALLEY (Levels 13-18) ---
  {
    level: 13,
    world: 3,
    name: 'Monster Jelly Nakal',
    goal: 'Jatuhkan batu permen untuk mengusir monster!',
    coins: 170,
    animal: { type: 'hamster', x: -1.7, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.5, y: 3.5, length: 2.0, dir: 'right', label: 'Batu' },
      { id: 'pin_2', type: 'vertical', x: -0.6, y: 1.2, length: 2.5, dir: 'up', label: 'Hamster' }
    ],
    boulders: [
      { id: 'b_1', x: 0.5, y: 4.4, r: 0.45 }
    ],
    monsters: [
      { id: 'm_1', x: 0.5, y: 0.6 }
    ],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Gilas monster di lorong dengan batu besar terlebih dahulu!'
  },
  {
    level: 14,
    world: 3,
    name: 'Lava vs Goblin',
    goal: 'Gunakan lava untuk mengalahkan monster, lalu padamkan!',
    coins: 180,
    animal: { type: 'koala', x: -1.6, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.6, y: 4.2, length: 2.0, dir: 'right', label: 'Lava' },
      { id: 'pin_2', type: 'horizontal', x: 0.6, y: 2.5, length: 2.0, dir: 'left', label: 'Air' },
      { id: 'pin_3', type: 'vertical', x: -0.5, y: 1.2, length: 2.5, dir: 'up', label: 'Koala' }
    ],
    liquids: [
      { type: 'water', count: 20, x: -0.8, y: 4.5 },
      { type: 'lava', count: 15, x: 0.6, y: 5.0 }
    ],
    monsters: [
      { id: 'm_1', x: 0.6, y: 0.6 }
    ],
    boulders: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Tumpahkan lava ke monster permen, lalu guyur air untuk menetralkannya!'
  },
  {
    level: 15,
    world: 3,
    name: 'Jembatan Cokelat',
    goal: 'Bantu Nugget Si Hamster menyeberang jurang!',
    coins: 190,
    animal: { type: 'hamster', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.0, y: 3.5, length: 2.2, dir: 'right', label: 'Batu' },
      { id: 'pin_2', type: 'vertical', x: -0.8, y: 1.2, length: 2.5, dir: 'up', label: 'Nugget' }
    ],
    boulders: [
      { id: 'b_1', x: 0.0, y: 4.3, r: 0.45 }
    ],
    spikes: [
      { x: 0.0, y: 0.2, width: 1.4 }
    ],
    monsters: [],
    liquids: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Tarik pin batu untuk mengisi lubang duri menjadi lantai aman.'
  },
  {
    level: 16,
    world: 3,
    name: 'Pilihan Manis',
    goal: 'Jangan salah menarik pin cairan!',
    coins: 200,
    animal: { type: 'koala', x: -1.5, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: -0.4, y: 3.8, length: 2.0, dir: 'left', label: 'Air' },
      { id: 'pin_2', type: 'horizontal', x: 0.8, y: 3.8, length: 2.0, dir: 'right', label: 'Lava' },
      { id: 'pin_3', type: 'vertical', x: -0.4, y: 1.2, length: 2.5, dir: 'up', label: 'Koala' }
    ],
    liquids: [
      { type: 'water', count: 20, x: -0.4, y: 4.6 },
      { type: 'lava', count: 16, x: 0.8, y: 4.6 }
    ],
    monsters: [
      { id: 'm_1', x: 0.8, y: 0.6 }
    ],
    boulders: [],
    spikes: [],
    solution: ['pin_2', 'pin_1', 'pin_3'],
    hint: 'Keluarkan lava ke arah monster terlebih dahulu, lalu guyur dengan air.'
  },
  {
    level: 17,
    world: 3,
    name: 'Dua Monster Permen',
    goal: 'Kalahkan dua monster sebelum Hamster lewat!',
    coins: 210,
    animal: { type: 'hamster', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: -0.2, y: 3.8, length: 2.0, dir: 'left', label: 'Batu 1' },
      { id: 'pin_2', type: 'horizontal', x: 1.0, y: 3.8, length: 2.0, dir: 'right', label: 'Batu 2' },
      { id: 'pin_3', type: 'vertical', x: -0.9, y: 1.2, length: 2.5, dir: 'up', label: 'Jalan' }
    ],
    boulders: [
      { id: 'b_1', x: -0.2, y: 4.6, r: 0.45 },
      { id: 'b_2', x: 1.0, y: 4.6, r: 0.45 }
    ],
    monsters: [
      { id: 'm_1', x: -0.2, y: 0.6 },
      { id: 'm_2', x: 1.0, y: 0.6 }
    ],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Jatuhkan kedua batu permen untuk mengalahkan kedua monster secara bergantian.'
  },
  {
    level: 18,
    world: 3,
    name: 'Pesta Lembah Permen',
    goal: 'Kombinasi batu, air, dan monster!',
    coins: 220,
    animal: { type: 'koala', x: -1.7, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.4, y: 4.5, length: 2.0, dir: 'right', label: 'Batu' },
      { id: 'pin_2', type: 'horizontal', x: -0.4, y: 3.2, length: 2.0, dir: 'left', label: 'Air' },
      { id: 'pin_3', type: 'vertical', x: -0.8, y: 1.2, length: 2.5, dir: 'up', label: 'Koala' }
    ],
    boulders: [
      { id: 'b_1', x: 0.4, y: 5.2, r: 0.45 }
    ],
    liquids: [
      { type: 'water', count: 18, x: -0.4, y: 4.0 },
      { type: 'lava', count: 14, x: 1.2, y: 0.8 }
    ],
    monsters: [
      { id: 'm_1', x: 0.4, y: 2.0 }
    ],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Gilas monster dengan batu, lalu padamkan lava dengan air agar Koala aman.'
  },

  // --- WORLD 4: DESERT WORLD (Levels 19-24) ---
  {
    level: 19,
    world: 4,
    name: 'Piramida Kuno',
    goal: 'Buka segel piramida untuk membebaskan Lucky!',
    coins: 230,
    animal: { type: 'dog', x: -1.6, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'vertical', x: -0.4, y: 1.2, length: 2.5, dir: 'up', label: 'Segel 1' },
      { id: 'pin_2', type: 'vertical', x: 0.8, y: 1.2, length: 2.5, dir: 'up', label: 'Segel 2' }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Buka segel pertama, lalu buka gerbang keluar piramida!'
  },
  {
    level: 20,
    world: 4,
    name: 'Bambi di Gurun Panas',
    goal: 'Padamkan sungai lahar sebelum memandu Bambi!',
    coins: 240,
    animal: { type: 'deer', x: -1.7, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.5, y: 4.2, length: 2.0, dir: 'right', label: 'Oasis' },
      { id: 'pin_2', type: 'vertical', x: -0.5, y: 1.2, length: 2.5, dir: 'up', label: 'Bambi' }
    ],
    liquids: [
      { type: 'water', count: 22, x: 0.5, y: 5.0 },
      { type: 'lava', count: 16, x: 0.5, y: 0.8 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Kucurkan air oasis untuk membekukan lahar panas di lantai bawah.'
  },
  {
    level: 21,
    world: 4,
    name: 'Labirin Pasir Emas',
    goal: 'Susun strategi 3 pin secara presisi!',
    coins: 250,
    animal: { type: 'deer', x: -1.8, y: 3.2 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: -1.4, y: 2.2, length: 2.0, dir: 'left', label: '1' },
      { id: 'pin_2', type: 'vertical', x: -0.2, y: 1.2, length: 2.5, dir: 'up', label: '2' },
      { id: 'pin_3', type: 'vertical', x: 1.0, y: 1.2, length: 2.5, dir: 'up', label: '3' }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Turunkan rusa, buka koridor tengah, lalu buka gerbang keluar.'
  },
  {
    level: 22,
    world: 4,
    name: 'Batu Raksasa Kuno',
    goal: 'Gunakan batu gurun untuk mengalahkan monster penjaga!',
    coins: 260,
    animal: { type: 'cat', x: -1.7, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.5, y: 3.8, length: 2.0, dir: 'right', label: 'Batu' },
      { id: 'pin_2', type: 'vertical', x: -0.6, y: 1.2, length: 2.5, dir: 'up', label: 'Mimi' }
    ],
    boulders: [
      { id: 'b_1', x: 0.5, y: 4.6, r: 0.45 }
    ],
    monsters: [
      { id: 'm_1', x: 0.5, y: 0.6 }
    ],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2'],
    hint: 'Gilas monster penjaga piramida dengan batu sebelum melepas Mimi.'
  },
  {
    level: 23,
    world: 4,
    name: 'Oasis Tersembunyi',
    goal: 'Padamkan dua jebakan lahar dengan air oasis!',
    coins: 270,
    animal: { type: 'deer', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.2, y: 4.4, length: 2.2, dir: 'right', label: 'Air' },
      { id: 'pin_2', type: 'vertical', x: -0.6, y: 1.2, length: 2.5, dir: 'up', label: 'Pintu 1' },
      { id: 'pin_3', type: 'vertical', x: 1.0, y: 1.2, length: 2.5, dir: 'up', label: 'Pintu 2' }
    ],
    liquids: [
      { type: 'water', count: 24, x: 0.2, y: 5.2 },
      { type: 'lava', count: 18, x: 0.2, y: 0.8 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Alirkan air ke lahar di bawah, baru buka seluruh pintu penyelamatan.'
  },
  {
    level: 24,
    world: 4,
    name: 'Kutukan Raja Gurun',
    goal: 'Tantangan 4 pin tingkat mahir!',
    coins: 280,
    animal: { type: 'rabbit', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.8, y: 4.2, length: 2.0, dir: 'right', label: 'Batu' },
      { id: 'pin_2', type: 'horizontal', x: -0.2, y: 3.4, length: 2.0, dir: 'left', label: 'Air' },
      { id: 'pin_3', type: 'vertical', x: -0.8, y: 1.2, length: 2.5, dir: 'up', label: 'Cici' },
      { id: 'pin_4', type: 'vertical', x: 1.2, y: 1.2, length: 2.5, dir: 'up', label: 'Keluar' }
    ],
    boulders: [
      { id: 'b_1', x: 0.8, y: 5.0, r: 0.45 }
    ],
    monsters: [
      { id: 'm_1', x: 0.8, y: 1.8 }
    ],
    liquids: [
      { type: 'water', count: 18, x: -0.2, y: 4.2 },
      { type: 'lava', count: 14, x: 0.8, y: 0.8 }
    ],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3', 'pin_4'],
    hint: 'Gilas monster dengan batu, guyur lava dengan air, lalu buka jalur Cici.'
  },

  // --- WORLD 5: MAGIC ISLAND (Levels 25-30) ---
  {
    level: 25,
    world: 5,
    name: 'Penyelamatan Kembar',
    goal: 'Bebaskan dua sahabat Kucing dan Kelinci!',
    coins: 300,
    animal: { type: 'cat', x: -1.6, y: 3.2 },
    secondaryAnimal: { type: 'rabbit', x: 1.6, y: 3.2 },
    exit: { x: 0.0, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: -1.4, y: 2.3, length: 2.0, dir: 'left', label: 'Kucing' },
      { id: 'pin_2', type: 'horizontal', x: 1.4, y: 2.3, length: 2.0, dir: 'right', label: 'Kelinci' },
      { id: 'pin_3', type: 'vertical', x: 0.0, y: 1.2, length: 2.5, dir: 'up', label: 'Pusat' }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Turunkan Mimi dan Cici ke lantai bawah, lalu buka pintu suaka di tengah!'
  },
  {
    level: 26,
    world: 5,
    name: 'Kristal Api & Air',
    goal: 'Gunakan kekuatan sihir air untuk menetralkan lava!',
    coins: 320,
    animal: { type: 'panda', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.4, y: 4.4, length: 2.0, dir: 'right', label: 'Air Sihir' },
      { id: 'pin_2', type: 'horizontal', x: 0.4, y: 2.8, length: 2.0, dir: 'left', label: 'Lava Sihir' },
      { id: 'pin_3', type: 'vertical', x: -0.6, y: 1.2, length: 2.5, dir: 'up', label: 'Bao Bao' }
    ],
    liquids: [
      { type: 'water', count: 24, x: 0.4, y: 5.2 },
      { type: 'lava', count: 16, x: 0.4, y: 3.6 }
    ],
    boulders: [],
    monsters: [
      { id: 'm_1', x: 1.4, y: 0.6 }
    ],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Kombinasikan air dan lava menjadi batu, lalu singkirkan rintangan.'
  },
  {
    level: 27,
    world: 5,
    name: 'Pintu Gerbang Mistis',
    goal: 'Gilas monster dan buka gerbang rahasia untuk Rubah!',
    coins: 340,
    animal: { type: 'fox', x: -1.7, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.5, y: 4.0, length: 2.0, dir: 'right', label: 'Batu Sihir' },
      { id: 'pin_2', type: 'vertical', x: -0.5, y: 1.2, length: 2.5, dir: 'up', label: 'Rubah' },
      { id: 'pin_3', type: 'vertical', x: 1.1, y: 1.2, length: 2.5, dir: 'up', label: 'Keluar' }
    ],
    boulders: [
      { id: 'b_1', x: 0.5, y: 4.8, r: 0.45 }
    ],
    monsters: [
      { id: 'm_1', x: 0.5, y: 0.6 }
    ],
    spikes: [],
    liquids: [],
    solution: ['pin_1', 'pin_2', 'pin_3'],
    hint: 'Hancurkan monster dengan batu mistis sebelum melepas Rusty.'
  },
  {
    level: 28,
    world: 5,
    name: 'Sahabat Sejati',
    goal: 'Selamatkan Koala dan Rusa ke tempat aman!',
    coins: 360,
    animal: { type: 'deer', x: -1.6, y: 3.2 },
    secondaryAnimal: { type: 'koala', x: 1.6, y: 3.2 },
    exit: { x: 0.0, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.0, y: 4.5, length: 2.2, dir: 'up', label: 'Air' },
      { id: 'pin_2', type: 'horizontal', x: -1.4, y: 2.2, length: 2.0, dir: 'left', label: 'Rusa' },
      { id: 'pin_3', type: 'horizontal', x: 1.4, y: 2.2, length: 2.0, dir: 'right', label: 'Koala' },
      { id: 'pin_4', type: 'vertical', x: 0.0, y: 1.2, length: 2.5, dir: 'up', label: 'Tengah' }
    ],
    liquids: [
      { type: 'water', count: 20, x: 0.0, y: 5.2 },
      { type: 'lava', count: 14, x: 0.0, y: 1.0 }
    ],
    boulders: [],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3', 'pin_4'],
    hint: 'Padamkan api di lantai tengah dengan air, lalu turunkan kedua hewan ke suaka!'
  },
  {
    level: 29,
    world: 5,
    name: 'Puncak Pulau Sihir',
    goal: 'Hadapi gabungan rintangan tersulit pulau!',
    coins: 380,
    animal: { type: 'bear', x: -1.8, y: 1.0 },
    exit: { x: 2.2, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.6, y: 4.8, length: 2.0, dir: 'right', label: 'Batu' },
      { id: 'pin_2', type: 'horizontal', x: -0.2, y: 3.8, length: 2.0, dir: 'left', label: 'Air' },
      { id: 'pin_3', type: 'vertical', x: -0.7, y: 1.2, length: 2.5, dir: 'up', label: 'Beruang' },
      { id: 'pin_4', type: 'vertical', x: 1.3, y: 1.2, length: 2.5, dir: 'up', label: 'Keluar' }
    ],
    boulders: [
      { id: 'b_1', x: 0.6, y: 5.6, r: 0.45 }
    ],
    monsters: [
      { id: 'm_1', x: 0.6, y: 2.2 }
    ],
    liquids: [
      { type: 'water', count: 20, x: -0.2, y: 4.6 },
      { type: 'lava', count: 15, x: 0.6, y: 0.8 }
    ],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3', 'pin_4'],
    hint: 'Gilas monster dengan batu, padamkan lava dengan air, lalu buka gerbang Koda.'
  },
  {
    level: 30,
    world: 5,
    name: 'Pesta Penyelamatan Akbar',
    goal: 'Level Terakhir! Bebaskan semua hewan dan jadilah Juara!',
    coins: 500,
    animal: { type: 'cat', x: -1.6, y: 3.4 },
    secondaryAnimal: { type: 'panda', x: 1.6, y: 3.4 },
    exit: { x: 0.0, y: 0.6 },
    pins: [
      { id: 'pin_1', type: 'horizontal', x: 0.0, y: 5.2, length: 2.2, dir: 'up', label: 'Air Murni' },
      { id: 'pin_2', type: 'horizontal', x: 0.0, y: 3.8, length: 2.2, dir: 'up', label: 'Batu Legenda' },
      { id: 'pin_3', type: 'horizontal', x: -1.4, y: 2.2, length: 2.0, dir: 'left', label: 'Kucing' },
      { id: 'pin_4', type: 'horizontal', x: 1.4, y: 2.2, length: 2.0, dir: 'right', label: 'Panda' },
      { id: 'pin_5', type: 'vertical', x: 0.0, y: 1.2, length: 2.5, dir: 'up', label: 'Gerbang Suaka' }
    ],
    liquids: [
      { type: 'water', count: 26, x: 0.0, y: 6.0 },
      { type: 'lava', count: 18, x: 0.0, y: 1.2 }
    ],
    boulders: [
      { id: 'b_1', x: 0.0, y: 4.4, r: 0.5 }
    ],
    monsters: [],
    spikes: [],
    solution: ['pin_1', 'pin_2', 'pin_3', 'pin_4', 'pin_5'],
    hint: 'Kucurkan air untuk membekukan lahar, jatuhkan batu pembatas, turunkan kedua hewan, dan buka gerbang kemenangan agung!'
  }
];

window.WORLDS_DATA = WORLDS_DATA;
window.LEVELS_DATA = LEVELS;
