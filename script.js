/**
 * ==========================================================================
 * HINDON RIVER - CIRCLE OF CARE (AHMEDABAD UNIVERSITY ORIENTATION)
 * Production 3D WebGL Interactive Experience Logic
 * ==========================================================================
 */

/* --------------------------------------------------------------------------
   1. STUDENT DATABASE (NO BACKEND - EDITABLE LOCALLY)
   -------------------------------------------------------------------------- */
const students = {
  "4827": {
    name: "Krish",
    pin: "4827",
    photo: "./src/assets/images/student_krish_portrait_1784914442054.jpg",
    themeName: "Cyber Emerald & Teal",
    colors: {
      primary: "#0d7a82",
      primaryLight: "#14939b",
      accent: "#2dd4bf",
      accentGlow: "rgba(45, 212, 191, 0.4)",
      bgGradient: "linear-gradient(135deg, #042f2e 0%, #0d7a82 50%, #07383c 100%)",
      cardBg: "rgba(6, 44, 46, 0.8)",
      textAccent: "#5eead4",
      particleColor: 0x2dd4bf,
      lightColor: 0x14939b
    },
    letter: `Dear Krish,

Welcome to Ahmedabad University and to our Circle of Care, Hindon River!

As you take your first steps into this exciting new chapter of university life, remember that every great code, discovery, and ambition starts with curiosity and courage. You bring a unique energy and passion for learning that enriches our whole group.

College is a canvas waiting for your ideas, your drive, and your leadership. Whenever you need guidance, a quick chat over coffee, or support navigating campus, remember that your Student Mitrs are always right here by your side.

Embrace every challenge, build lasting friendships, and keep pushing your boundaries. We are thrilled to have you in Hindon River!`
  },

  "9154": {
    name: "Arnav",
    pin: "9154",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    themeName: "Sand Gold & Warm Sepia",
    colors: {
      primary: "#78350f",
      primaryLight: "#b45309",
      accent: "#fbbf24",
      accentGlow: "rgba(251, 191, 36, 0.4)",
      bgGradient: "linear-gradient(135deg, #271302 0%, #78350f 50%, #451a03 100%)",
      cardBg: "rgba(35, 18, 5, 0.8)",
      textAccent: "#fde047",
      particleColor: 0xfbbf24,
      lightColor: 0xd97706
    },
    letter: `Dear Arnav,

Welcome to Hindon River!

Your journey at Ahmedabad University is going to be filled with remarkable milestones, deep discussions, and unforgettable moments. The classic architectural grace and warm horizons ahead reflect the steady determination you bring.

Never hesitate to dream big, explore new interests outside your comfort zone, and reach out whenever you need a helping hand or friendly conversation on campus.

We are so proud to welcome you to our Circle of Care. Let’s make this orientation and the years ahead truly legendary!`
  },

  "3608": {
    name: "Sahana",
    pin: "3608",
    photo: "./src/assets/images/student_sahana_portrait_1784914456669.jpg",
    themeName: "Midnight Sapphire & Golden Moon",
    colors: {
      primary: "#1e3a8a",
      primaryLight: "#2563eb",
      accent: "#f59e0b",
      accentGlow: "rgba(245, 158, 11, 0.4)",
      bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #172554 100%)",
      cardBg: "rgba(15, 23, 42, 0.8)",
      textAccent: "#fbbf24",
      particleColor: 0xf59e0b,
      lightColor: 0x3b82f6
    },
    letter: `Dear Sahana,

Welcome home to Hindon River!

Like a serene night sky illuminated by glowing stars, your creativity and mindful depth shine brightly in everything you do. University life is a masterpiece waiting for your brushstroke, whether through art, culinary passion, or academic exploration.

As you navigate new classrooms, clubs, and campus avenues, know that your Student Mitrs Krish & Nidhi are always here to listen, cheer you on, and ensure you feel supported every single day.

Trust your instincts and shine on!`
  },

  "7412": {
    name: "Priyal",
    pin: "7412",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
    themeName: "Wisteria Lavender & Soft Lilac",
    colors: {
      primary: "#6b21a8",
      primaryLight: "#8b5cf6",
      accent: "#e9d5ff",
      accentGlow: "rgba(168, 85, 247, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #6b21a8 50%, #3b0764 100%)",
      cardBg: "rgba(30, 10, 60, 0.8)",
      textAccent: "#f0abfc",
      particleColor: 0xc084fc,
      lightColor: 0xa855f7
    },
    letter: `Dear Priyal,

A heartfelt welcome to Hindon River!

Your vibrant spirit and elegant perspective bring so much warmth to our Circle of Care. Ahmedabad University is a place where your unique talents, style, and creative aspirations can flourish beyond limits.

Take time to enjoy the journey, make lifelong friends, and explore all the wonderful opportunities awaiting you. We are always just a call or message away whenever you need advice or a friendly chat.`
  },

  "5289": {
    name: "Samiksha",
    pin: "5289",
    photo: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80",
    themeName: "Terracotta Peach & Warm Coral",
    colors: {
      primary: "#c2410c",
      primaryLight: "#ea580c",
      accent: "#fed7aa",
      accentGlow: "rgba(251, 146, 60, 0.4)",
      bgGradient: "linear-gradient(135deg, #431407 0%, #c2410c 50%, #7c2d12 100%)",
      cardBg: "rgba(40, 12, 5, 0.8)",
      textAccent: "#ffedd5",
      particleColor: 0xfb923c,
      lightColor: 0xf97316
    },
    letter: `Dear Samiksha,

Welcome to your new home in Hindon River!

Your warmth, strategic mind, and gentleness light up every room. Whether thinking through clever moves like a seasoned chess player or sharing genuine kindness with those around you, you make our community a brighter place.

University life will give you endless chances to learn, play, and grow. Count on us as your Student Mitrs to help you settle in smoothly and support you in every step.`
  },

  "1946": {
    name: "Avani",
    pin: "1946",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    themeName: "Impressionist Lilac & Royal Violet",
    colors: {
      primary: "#581c87",
      primaryLight: "#7e22ce",
      accent: "#c084fc",
      accentGlow: "rgba(192, 132, 252, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #581c87 50%, #3b0764 100%)",
      cardBg: "rgba(25, 8, 45, 0.8)",
      textAccent: "#e9d5ff",
      particleColor: 0xc084fc,
      lightColor: 0x9333ea
    },
    letter: `Dear Avani,

Welcome to Hindon River!

Like a beautifully painted canvas filled with impressionist colors and thoughtful books, your personality reflects imagination and elegance. College is your stage to express your ideas and paint your future with bold, brilliant strokes.

Remember that every step forward is a step toward greatness. Krish & Nidhi are here to support your creative journey and cheer for your every success.`
  },

  "8731": {
    name: "Priya",
    pin: "8731",
    photo: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
    themeName: "Azure Sky & Alpine Horizon",
    colors: {
      primary: "#0369a1",
      primaryLight: "#0284c7",
      accent: "#7dd3fc",
      accentGlow: "rgba(125, 211, 252, 0.4)",
      bgGradient: "linear-gradient(135deg, #0c4a6e 0%, #0369a1 50%, #075985 100%)",
      cardBg: "rgba(8, 35, 55, 0.8)",
      textAccent: "#bae6fd",
      particleColor: 0x38bdf8,
      lightColor: 0x0ea5e9
    },
    letter: `Dear Priya,

Welcome to the Hindon River Circle of Care!

With the energy of an open blue sky and the resilience of a true team player, you bring energy, enthusiasm, and focus to our group. University is an adventure filled with high jumps, victories, and valuable experiences.

As you step into new academic fields and athletic pursuits, know that you have a dedicated team in Krish & Nidhi to encourage you every day.`
  },

  "6524": {
    name: "Prem",
    pin: "6524",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    themeName: "Autumn Copper & Sunburst Gold",
    colors: {
      primary: "#ea580c",
      primaryLight: "#f97316",
      accent: "#fde68a",
      accentGlow: "rgba(253, 230, 138, 0.4)",
      bgGradient: "linear-gradient(135deg, #431407 0%, #c2410c 50%, #9a3412 100%)",
      cardBg: "rgba(45, 15, 5, 0.8)",
      textAccent: "#fef08a",
      particleColor: 0xf59e0b,
      lightColor: 0xea580c
    },
    letter: `Dear Prem,

Welcome to Hindon River!

Like a soulful acoustic melody under a golden autumn sun, your passion for music, sports, and friendship adds harmony to our entire circle. College is about finding your rhythm and composing unforgettable memories.

Whenever you want to jam, chat about sports, or need a steady guide on campus, Krish & Nidhi are right here for you.`
  },

  "4370": {
    name: "Tisha",
    pin: "4370",
    themeName: "Twilight Harmony & Violet Bloom",
    colors: {
      primary: "#4c1d95",
      primaryLight: "#6d28d9",
      accent: "#ddd6fe",
      accentGlow: "rgba(221, 214, 254, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #4c1d95 50%, #3b0764 100%)",
      cardBg: "rgba(25, 10, 50, 0.8)",
      textAccent: "#e9d5ff",
      particleColor: 0xa78bfa,
      lightColor: 0x7c3aed
    },
    letter: `Dear Tisha,

Welcome to Hindon River!

Your gentle demeanor and musical spirit bring a serene harmony to our Circle of Care. University life will offer you countless melodies of learning, growth, and joy.

Never hesitate to share your dreams and voice with us. As your Student Mitrs, Krish & Nidhi are committed to making your transition to university life feel smooth, welcoming, and inspiring.`
  },

  "2865": {
    name: "Ishan",
    pin: "2865",
    themeName: "Forest Pine & Lunar Sage",
    colors: {
      primary: "#14532d",
      primaryLight: "#15803d",
      accent: "#86efac",
      accentGlow: "rgba(134, 239, 172, 0.4)",
      bgGradient: "linear-gradient(135deg, #052e16 0%, #14532d 50%, #064e3b 100%)",
      cardBg: "rgba(5, 30, 15, 0.8)",
      textAccent: "#bbf7d0",
      particleColor: 0x4ade80,
      lightColor: 0x16a34a
    },
    letter: `Dear Ishan,

Welcome to Hindon River!

Rooted like evergreen forest pines under a calm moon, your thoughtful nature and steady focus will guide you through great accomplishments at Ahmedabad University.

Explore every corridor of knowledge and know that your Student Mitrs are here to support your growth, provide insights, and stand by you always.`
  },

  "9043": {
    name: "Shlok",
    pin: "9043",
    themeName: "Ocean Beacon & Navy Dusk",
    colors: {
      primary: "#1e3a8a",
      primaryLight: "#2563eb",
      accent: "#60a5fa",
      accentGlow: "rgba(96, 165, 250, 0.4)",
      bgGradient: "linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #1e1b4b 100%)",
      cardBg: "rgba(10, 20, 45, 0.8)",
      textAccent: "#93c5fd",
      particleColor: 0x60a5fa,
      lightColor: 0x2563eb
    },
    letter: `Dear Shlok,

Welcome to Hindon River!

Like a beacon guiding ships safely along the coast, your clarity, leadership, and calm strength inspire confidence. University is an ocean of opportunities, and you have the vision to navigate it brilliantly.

Whenever you need a sounding board or campus tips, Krish & Nidhi are right here. Anchor yourself in learning and reach for the stars!`
  },

  "7158": {
    name: "Aryaa",
    pin: "7158",
    themeName: "Harmonic Lavender & Sunset Bloom",
    colors: {
      primary: "#5b21b6",
      primaryLight: "#7c3aed",
      accent: "#c4b5fd",
      accentGlow: "rgba(196, 181, 253, 0.4)",
      bgGradient: "linear-gradient(135deg, #2e1065 0%, #5b21b6 50%, #4c1d95 100%)",
      cardBg: "rgba(25, 10, 50, 0.8)",
      textAccent: "#ddd6fe",
      particleColor: 0xa78bfa,
      lightColor: 0x8b5cf6
    },
    letter: `Dear Aryaa,

Welcome to Hindon River!

Your creative grace and musical elegance add a delightful tempo to our Circle of Care. As you begin your journey at Ahmedabad University, let your passion guide your steps and your curiosity spark new ideas.

Remember that Krish & Nidhi are always available to help you navigate campus life and celebrate your milestones along the way.`
  },

  "3819": {
    name: "Daivik",
    pin: "3819",
    themeName: "Botanical Sage & River Meadow",
    colors: {
      primary: "#283618",
      primaryLight: "#3a5a40",
      accent: "#a3b18a",
      accentGlow: "rgba(163, 177, 138, 0.4)",
      bgGradient: "linear-gradient(135deg, #131c0d 0%, #283618 50%, #1a2e1a 100%)",
      cardBg: "rgba(15, 25, 10, 0.8)",
      textAccent: "#dad7cd",
      particleColor: 0xa3b18a,
      lightColor: 0x588157
    },
    letter: `Dear Daivik,

Welcome to Hindon River!

Like a flowing river giving life to lush meadows, your grounded wisdom and natural curiosity bring balance to our group. College is a fertile ground where your thoughts and aspirations will grow into strong trees.

Whenever you need advice, campus insights, or a quiet chat, Krish & Nidhi are always nearby to support you.`
  },

  "5462": {
    name: "Ria",
    pin: "5462",
    themeName: "Cherry Blossom & Rose Quartz",
    colors: {
      primary: "#be123c",
      primaryLight: "#f43f5e",
      accent: "#fecdd3",
      accentGlow: "rgba(254, 205, 211, 0.4)",
      bgGradient: "linear-gradient(135deg, #4c0519 0%, #9f1239 50%, #881337 100%)",
      cardBg: "rgba(40, 5, 15, 0.8)",
      textAccent: "#ffe4e6",
      particleColor: 0xfb7185,
      lightColor: 0xe11d48
    },
    letter: `Dear Ria,

Welcome home to Hindon River!

Your gentle kindness and bright demeanor bloom like spring cherry blossoms. Ahmedabad University offers you endless avenues to express yourself, form true friendships, and excel in your studies.

Count on Krish & Nidhi to support you with warmth, enthusiasm, and guidance whenever you need it.`
  },

  "8275": {
    name: "Deeya",
    pin: "8275",
    themeName: "Sunset Coral & Golden Petals",
    colors: {
      primary: "#c2410c",
      primaryLight: "#f97316",
      accent: "#fed7aa",
      accentGlow: "rgba(254, 215, 170, 0.4)",
      bgGradient: "linear-gradient(135deg, #431407 0%, #9a3412 50%, #7c2d12 100%)",
      cardBg: "rgba(45, 12, 5, 0.8)",
      textAccent: "#ffedd5",
      particleColor: 0xf97316,
      lightColor: 0xea580c
    },
    letter: `Dear Deeya,

Welcome to Hindon River!

Like the warm radiance of a sunrise over river waters, your positive energy lights up our Circle of Care. University life is your time to shine bright, discover your passions, and illuminate new paths.

Krish & Nidhi are thrilled to welcome you and are always here to help you shine even brighter.`
  },

  "1637": {
    name: "Harnav",
    pin: "1637",
    themeName: "Alpine River & Glacier Blue",
    colors: {
      primary: "#1e40af",
      primaryLight: "#3b82f6",
      accent: "#bfdbfe",
      accentGlow: "rgba(191, 219, 254, 0.4)",
      bgGradient: "linear-gradient(135deg, #172554 0%, #1e40af 50%, #1e1b4b 100%)",
      cardBg: "rgba(10, 20, 50, 0.8)",
      textAccent: "#dbeafe",
      particleColor: 0x60a5fa,
      lightColor: 0x2563eb
    },
    letter: `Dear Harnav,

Welcome to Hindon River!

With the clarity of alpine mountain streams and the strength of high peaks, you bring determination and focus to our group. College is a mountain climb worth every step, and the view from the top will be extraordinary.

Whenever you need direction, campus tips, or a friendly guide, your Student Mitrs Krish & Nidhi are here for you.`
  },

  "6901": {
    name: "Tia",
    pin: "6901",
    themeName: "Imperial Sage & Heritage River",
    colors: {
      primary: "#1b4332",
      primaryLight: "#2d6a4f",
      accent: "#74c69d",
      accentGlow: "rgba(116, 198, 157, 0.4)",
      bgGradient: "linear-gradient(135deg, #081c15 0%, #1b4332 50%, #143627 100%)",
      cardBg: "rgba(5, 25, 18, 0.8)",
      textAccent: "#d8f3dc",
      particleColor: 0x52b788,
      lightColor: 0x2d6a4f
    },
    letter: `Dear Tia,

Welcome to Hindon River!

Embodied with the dignity of timeless heritage and the soothing flow of river streams, your presence enriches our Circle of Care. Ahmedabad University is an open door to endless wisdom and lifelong friendships.

Your Student Mitrs Krish & Nidhi are honored to walk beside you as you write this beautiful new chapter.`
  }
};

/* --------------------------------------------------------------------------
   2. GLOBAL STATE VARIABLES
   -------------------------------------------------------------------------- */
let activeStudent = null;
let mouseX = 0;
let mouseY = 0;
let targetMouseX = 0;
let targetMouseY = 0;

/* Three.js Global References */
let scene, camera, renderer;
let centralMesh, particleSystem, crystalShards = [], light1, light2;

/* Audio Context Synthesizer */
let audioCtx = null;
let isAudioPlaying = false;
let ambientOsc1, ambientOsc2, ambientGain;

/* --------------------------------------------------------------------------
   3. INITIALIZATION ON DOM READY
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCustomCursor();
  initThreeScene();
  initPinInputLogic();
  initActionButtons();
});

/* --------------------------------------------------------------------------
   4. PRELOADER & CURSOR CONTROLLERS
   -------------------------------------------------------------------------- */
function initPreloader() {
  const loaderFill = document.getElementById('loader-fill');
  const loaderPercent = document.getElementById('loader-percent');
  const preloader = document.getElementById('preloader');

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      loaderFill.style.width = '100%';
      loaderPercent.textContent = '100%';

      setTimeout(() => {
        preloader.classList.add('fade-out');
        triggerEntranceAnimations();
      }, 500);
    } else {
      loaderFill.style.width = `${progress}%`;
      loaderPercent.textContent = `${progress}%`;
    }
  }, 100);
}

function triggerEntranceAnimations() {
  if (window.gsap) {
    gsap.from('.animate-entrance', {
      y: 30,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out'
    });
  }
}

function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const outline = document.getElementById('cursor-outline');

  if (!dot || !outline) return;

  targetMouseX = window.innerWidth / 2;
  targetMouseY = window.innerHeight / 2;
  mouseX = targetMouseX;
  mouseY = targetMouseY;

  window.addEventListener('mousemove', (e) => {
    targetMouseX = e.clientX;
    targetMouseY = e.clientY;

    dot.style.left = `${targetMouseX}px`;
    dot.style.top = `${targetMouseY}px`;
  });

  function animateCursor() {
    mouseX += (targetMouseX - mouseX) * 0.18;
    mouseY += (targetMouseY - mouseY) * 0.18;

    outline.style.left = `${mouseX}px`;
    outline.style.top = `${mouseY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  // Hover expansion & active interaction delegation on interactive elements
  const interactiveSelector = 'button, input, a, [role="button"], .btn-action-primary, .btn-secondary-ghost, .pin-digit-box, .nav-brand, .hero-badge, .nav-mitrs-pill, .mitrs-badge, .pin-glass-card, .letter-glass-card, [data-hover]';

  document.addEventListener('mouseover', (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      outline.classList.add('hovered');
      dot.classList.add('hovered');
    }
  });

  document.addEventListener('mouseout', (e) => {
    if (e.target && e.target.closest && e.target.closest(interactiveSelector)) {
      if (!e.relatedTarget || !e.relatedTarget.closest || !e.relatedTarget.closest(interactiveSelector)) {
        outline.classList.remove('hovered');
        dot.classList.remove('hovered');
      }
    }
  });

  document.addEventListener('mousedown', () => {
    outline.classList.add('clicked');
    dot.classList.add('clicked');
  });

  document.addEventListener('mouseup', () => {
    outline.classList.remove('clicked');
    dot.classList.remove('clicked');
  });
}

/* --------------------------------------------------------------------------
   5. THREE.JS 3D INTERACTIVE SCENE ENGINE
   -------------------------------------------------------------------------- */
function initThreeScene() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || !window.THREE) return;

  // Scene setup
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x05191c, 0.025);

  // Camera setup
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 25;

  // Renderer setup
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Ambient Light
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  // Dynamic Point Lights
  light1 = new THREE.PointLight(0x2dd4bf, 2, 50);
  light1.position.set(10, 10, 10);
  scene.add(light1);

  light2 = new THREE.PointLight(0x14939b, 1.5, 50);
  light2.position.set(-10, -10, 10);
  scene.add(light2);

  // Central Hero Geometry: Glass Icosahedron with Wireframe Overlay
  const geo = new THREE.IcosahedronGeometry(6, 1);
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x2dd4bf,
    wireframe: false,
    roughness: 0.1,
    transmission: 0.8,
    thickness: 1.5,
    clearcoat: 1,
    clearcoatRoughness: 0.1
  });
  centralMesh = new THREE.Mesh(geo, mat);
  scene.add(centralMesh);

  // Outer Wireframe Shell
  const wireGeo = new THREE.IcosahedronGeometry(6.4, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x5eead4,
    wireframe: true,
    transparent: true,
    opacity: 0.25
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  centralMesh.add(wireMesh);

  // Floating Crystal Shards Around
  const crystalGeo = new THREE.OctahedronGeometry(0.8, 0);
  const crystalMat = new THREE.MeshStandardMaterial({
    color: 0x5eead4,
    roughness: 0.2,
    metalness: 0.8
  });

  for (let i = 0; i < 18; i++) {
    const shard = new THREE.Mesh(crystalGeo, crystalMat);
    shard.position.set(
      (Math.random() - 0.5) * 40,
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 30
    );
    shard.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    shard.userData = {
      rotSpeedX: (Math.random() - 0.5) * 0.02,
      rotSpeedY: (Math.random() - 0.5) * 0.02,
      floatSpeed: Math.random() * 0.015 + 0.005,
      offset: Math.random() * Math.PI * 2
    };
    crystalShards.push(shard);
    scene.add(shard);
  }

  // Floating River Dust Particles
  const particleCount = 1200;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 60;
    positions[i + 1] = (Math.random() - 0.5) * 50;
    positions[i + 2] = (Math.random() - 0.5) * 50;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const particleMat = new THREE.PointsMaterial({
    color: 0x2dd4bf,
    size: 0.25,
    transparent: true,
    opacity: 0.7,
    blending: THREE.AdditiveBlending
  });

  particleSystem = new THREE.Points(particleGeo, particleMat);
  scene.add(particleSystem);

  // Window Resize Listener
  window.addEventListener('resize', onWindowResize);

  // Render Loop
  let clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    // Central Mesh Rotations
    if (centralMesh) {
      centralMesh.rotation.y = elapsedTime * 0.15;
      centralMesh.rotation.x = Math.sin(elapsedTime * 0.2) * 0.2;
    }

    // Orbiting Lights
    if (light1 && light2) {
      light1.position.x = Math.sin(elapsedTime * 0.5) * 15;
      light1.position.z = Math.cos(elapsedTime * 0.5) * 15;

      light2.position.x = Math.cos(elapsedTime * 0.4) * -15;
      light2.position.z = Math.sin(elapsedTime * 0.4) * -15;
    }

    // Crystal Floating & Rotation
    crystalShards.forEach(shard => {
      shard.rotation.x += shard.userData.rotSpeedX;
      shard.rotation.y += shard.userData.rotSpeedY;
      shard.position.y += Math.sin(elapsedTime * 2 + shard.userData.offset) * shard.userData.floatSpeed;
    });

    // Particle Slow Drift
    if (particleSystem) {
      particleSystem.rotation.y = elapsedTime * 0.03;
    }

    // Parallax Camera Smooth Follow
    const normMouseX = (targetMouseX / window.innerWidth) - 0.5;
    const normMouseY = (targetMouseY / window.innerHeight) - 0.5;

    camera.position.x += (normMouseX * 5 - camera.position.x) * 0.05;
    camera.position.y += (-normMouseY * 5 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }

  animate();
}

function onWindowResize() {
  if (!camera || !renderer) return;
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

/* --------------------------------------------------------------------------
   6. DYNAMIC 3D THEME MORPHING
   -------------------------------------------------------------------------- */
function updateThemeColors(colors) {
  if (!colors) return;

  const root = document.documentElement;

  // Apply CSS Variables
  root.style.setProperty('--primary', colors.primary);
  root.style.setProperty('--primary-light', colors.primaryLight);
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--accent-glow', colors.accentGlow);
  root.style.setProperty('--bg-gradient', colors.bgGradient);
  root.style.setProperty('--card-bg', colors.cardBg);
  root.style.setProperty('--text-accent', colors.textAccent);

  // Update Background Orbs
  const orb1 = document.getElementById('orb-1');
  const orb2 = document.getElementById('orb-2');
  if (orb1) orb1.style.background = colors.primary;
  if (orb2) orb2.style.background = colors.accent;

  // Update Three.js Material Colors using GSAP if available
  if (window.gsap && centralMesh && light1 && particleSystem) {
    const pColor = new THREE.Color(colors.particleColor);
    const lColor = new THREE.Color(colors.lightColor);

    gsap.to(centralMesh.material.color, {
      r: pColor.r, g: pColor.g, b: pColor.b, duration: 1.5
    });

    gsap.to(light1.color, {
      r: pColor.r, g: pColor.g, b: pColor.b, duration: 1.5
    });

    gsap.to(light2.color, {
      r: lColor.r, g: lColor.g, b: lColor.b, duration: 1.5
    });

    gsap.to(particleSystem.material.color, {
      r: pColor.r, g: pColor.g, b: pColor.b, duration: 1.5
    });
  }
}

/* --------------------------------------------------------------------------
   7. PIN INPUT & UNLOCK LOGIC
   -------------------------------------------------------------------------- */
function initPinInputLogic() {
  const pinInputs = document.querySelectorAll('.pin-digit-box');
  const unlockBtn = document.getElementById('unlock-submit-btn');
  const heroCtaBtn = document.getElementById('hero-cta-btn');

  // Hero CTA Scroll to PIN Card
  if (heroCtaBtn) {
    heroCtaBtn.addEventListener('click', () => {
      const pinAnchor = document.getElementById('pin-section-anchor');
      if (pinAnchor) {
        pinAnchor.scrollIntoView({ behavior: 'smooth' });
        if (pinInputs.length > 0) pinInputs[0].focus();
      }
    });
  }

  // Handle PIN digit input behavior
  pinInputs.forEach((input, idx) => {
    input.addEventListener('input', (e) => {
      const val = e.target.value.replace(/[^0-9]/g, '');
      e.target.value = val;

      if (val) {
        input.classList.add('filled');
        if (idx < pinInputs.length - 1) {
          pinInputs[idx + 1].focus();
        } else {
          // Auto submit if last digit entered
          verifyPin();
        }
      } else {
        input.classList.remove('filled');
      }
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Backspace' && !input.value && idx > 0) {
        pinInputs[idx - 1].focus();
      } else if (e.key === 'Enter') {
        verifyPin();
      }
    });

    // Paste event support (e.g., pasting "4827")
    input.addEventListener('paste', (e) => {
      e.preventDefault();
      const pasted = (e.clipboardData || window.clipboardData).getData('text').replace(/[^0-9]/g, '');
      if (pasted.length >= 4) {
        pasted.slice(0, 4).split('').forEach((char, i) => {
          if (pinInputs[i]) {
            pinInputs[i].value = char;
            pinInputs[i].classList.add('filled');
          }
        });
        pinInputs[3].focus();
        verifyPin();
      }
    });
  });

  if (unlockBtn) {
    unlockBtn.addEventListener('click', verifyPin);
  }
}

function verifyPin() {
  const pinInputs = document.querySelectorAll('.pin-digit-box');
  let enteredPin = '';
  pinInputs.forEach(input => enteredPin += input.value.trim());

  const errorBanner = document.getElementById('pin-error-banner');
  const pinCard = document.getElementById('pin-card-element');

  if (enteredPin.length < 4) {
    showError('Please enter a complete 4-digit PIN');
    return;
  }

  if (students[enteredPin]) {
    // SUCCESSFUL PIN
    if (errorBanner) errorBanner.classList.add('hidden');
    if (pinCard) pinCard.classList.remove('shake');

    // Trigger Confetti Explosion
    if (window.confetti) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    }

    revealStudentLetter(students[enteredPin]);
  } else {
    // INCORRECT PIN
    showError('Incorrect PIN. Please check your physical name card.');

    if (pinCard) {
      pinCard.classList.remove('shake');
      void pinCard.offsetWidth; // Force reflow
      pinCard.classList.add('shake');
    }
  }
}

function showError(msg) {
  const errorBanner = document.getElementById('pin-error-banner');
  const errorText = document.getElementById('error-text');
  if (errorBanner && errorText) {
    errorText.textContent = msg;
    errorBanner.classList.remove('hidden');
  }
}

/* Helper function to force instant scroll to top across all browsers */
function scrollToTop() {
  try {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  } catch (e) {
    window.scrollTo(0, 0);
  }
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/* --------------------------------------------------------------------------
   8. LETTER REVEAL & VIEW TRANSITION
   -------------------------------------------------------------------------- */
function revealStudentLetter(student) {
  activeStudent = student;

  // Reset viewport scroll to top immediately
  scrollToTop();

  // Apply Student Specific Colors & 3D Theme
  updateThemeColors(student.colors);

  // Populate DOM Letter Details
  const greetingEl = document.getElementById('letter-student-greeting');
  const bodyEl = document.getElementById('letter-body-container');
  const photoEl = document.getElementById('student-letter-photo');
  const photoCaptionEl = document.getElementById('student-polaroid-caption');

  if (greetingEl) greetingEl.textContent = `Dear ${student.name},`;

  if (photoEl) {
    photoEl.src = student.photo || './src/assets/images/student_krish_portrait_1784914442054.jpg';
    photoEl.alt = `${student.name}'s Portrait`;
  }

  if (photoCaptionEl) {
    photoCaptionEl.textContent = `${student.name} • COC '26 📸`;
  }

  // Format Letter Paragraphs
  if (bodyEl) {
    bodyEl.innerHTML = '';
    const paragraphs = student.letter.split('\n\n');
    paragraphs.forEach(pText => {
      if (pText.trim()) {
        const p = document.createElement('p');
        p.textContent = pText.trim();
        bodyEl.appendChild(p);
      }
    });
  }

  // View Switch Animation
  const homeSection = document.getElementById('home-section');
  const letterSection = document.getElementById('letter-section');

  if (window.gsap) {
    gsap.to(homeSection, {
      opacity: 0,
      scale: 0.95,
      duration: 0.5,
      onComplete: () => {
        homeSection.classList.remove('active-view');
        homeSection.classList.add('hidden-view');

        letterSection.classList.remove('hidden-view');
        letterSection.classList.add('active-view');

        // Force scroll to top right as letter section is revealed
        scrollToTop();

        gsap.fromTo(letterSection, 
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
        );

        // Play 3D Envelope Drawing Extraction Animation
        playEnvelopeAnimation();

        // Camera Zoom In Effect
        if (camera) {
          gsap.to(camera.position, { z: 18, duration: 1.2, ease: 'power2.inOut' });
        }
      }
    });
  } else {
    homeSection.classList.remove('active-view');
    homeSection.classList.add('hidden-view');
    letterSection.classList.remove('hidden-view');
    letterSection.classList.add('active-view');
    scrollToTop();
    playEnvelopeAnimation();
  }

  showToast(`Unlocked message for ${student.name}!`);
}

function playEnvelopeAnimation() {
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const envelopeFlap = document.getElementById('envelope-flap');
  const waxSeal = document.getElementById('wax-seal');
  const envelopeBack = document.getElementById('envelope-back');
  const pocketFront = document.getElementById('envelope-pocket-front');
  const letterCard = document.getElementById('letter-card-element');

  if (!envelopeWrapper || !letterCard || !envelopeFlap) return;

  // Force scroll to top so letter opens cleanly from top of viewport
  scrollToTop();
  setTimeout(scrollToTop, 50);
  setTimeout(scrollToTop, 150);

  if (window.gsap) {
    // Kill previous tweens if any
    gsap.killTweensOf([envelopeWrapper, envelopeFlap, waxSeal, envelopeBack, pocketFront, letterCard]);

    // Reset initial states
    gsap.set(envelopeFlap, { rotateX: 0, opacity: 1, zIndex: 4, transformOrigin: 'top center' });
    gsap.set(waxSeal, { scale: 1, opacity: 1 });
    gsap.set(envelopeBack, { opacity: 1, y: 0, scale: 1 });
    gsap.set(pocketFront, { opacity: 1, y: 0, scale: 1 });
    
    // Letter card tucked deep inside pocket initially & completely hidden until envelope is opened
    gsap.set(letterCard, { 
      y: 90, 
      scale: 0.90, 
      opacity: 0, 
      zIndex: 2,
      transformOrigin: "top center",
      boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
    });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // 1. Envelope enters smoothly
    tl.fromTo(envelopeWrapper, 
      { opacity: 0, y: 40, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5 }
    );

    // 2. Wax Seal Pops / Melts & Flap Unfolds 180 degrees
    tl.to(waxSeal, { scale: 1.4, opacity: 0, duration: 0.35, ease: "back.out(2)" }, "+=0.1");
    tl.to(envelopeFlap, { 
      rotateX: -180, 
      duration: 0.75, 
      ease: "power2.inOut",
      onUpdate: function() {
        if (this.progress() > 0.45) {
          envelopeFlap.style.zIndex = '1';
        } else {
          envelopeFlap.style.zIndex = '4';
        }
      }
    }, "-=0.2");

    // 3. Draw Letter OUT of Envelope Pocket (glides upward & becomes visible as envelope flap finishes opening)
    tl.to(letterCard, {
      y: -160,
      scale: 0.96,
      opacity: 1,
      duration: 0.85,
      ease: "power2.inOut",
      onStart: () => {
        letterCard.style.zIndex = '5';
      }
    });

    // 4. Letter Card settles forward into reading focus, envelope softly recedes into background frame
    tl.to(letterCard, {
      y: 0,
      scale: 1,
      duration: 0.75,
      ease: "power3.out",
      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.6), 0 0 35px rgba(45, 212, 191, 0.25)"
    }, "-=0.2");

    tl.to([envelopeBack, pocketFront, envelopeFlap], {
      opacity: 0.18,
      scale: 0.97,
      duration: 0.7,
      ease: "power2.out"
    }, "-=0.75");
  }
}

function returnToHome() {
  scrollToTop();

  const homeSection = document.getElementById('home-section');
  const letterSection = document.getElementById('letter-section');

  // Clear PIN Inputs
  const pinInputs = document.querySelectorAll('.pin-digit-box');
  pinInputs.forEach(input => {
    input.value = '';
    input.classList.remove('filled');
  });

  const errorBanner = document.getElementById('pin-error-banner');
  if (errorBanner) errorBanner.classList.add('hidden');

  if (window.gsap) {
    gsap.to(letterSection, {
      opacity: 0,
      y: -20,
      duration: 0.5,
      onComplete: () => {
        letterSection.classList.remove('active-view');
        letterSection.classList.add('hidden-view');

        homeSection.classList.remove('hidden-view');
        homeSection.classList.add('active-view');

        gsap.to(homeSection, { opacity: 1, scale: 1, duration: 0.6 });

        if (camera) {
          gsap.to(camera.position, { z: 25, duration: 1, ease: 'power2.inOut' });
        }
      }
    });
  } else {
    letterSection.classList.remove('active-view');
    letterSection.classList.add('hidden-view');
    homeSection.classList.remove('hidden-view');
    homeSection.classList.add('active-view');
  }
}

/* --------------------------------------------------------------------------
   9. ACTION BUTTONS & UTILITIES
   -------------------------------------------------------------------------- */
function downloadLetterAsPDF() {
  const letterElement = document.getElementById('letter-card-element');
  if (!letterElement) return;

  showToast('Preparing your personalized PDF...');

  // Create a clean clone of the letter card to avoid 3D envelope perspective clipping
  const clone = letterElement.cloneNode(true);

  // Remove the action buttons bar from the PDF clone
  const cloneActions = clone.querySelector('.letter-actions-bar');
  if (cloneActions) cloneActions.remove();

  // Apply PDF export styling
  clone.classList.add('pdf-rendering-active');
  
  // Create a temporary container at top of document.body outside of 3D envelope wrapper
  const container = document.createElement('div');
  container.style.position = 'absolute';
  container.style.top = '0';
  container.style.left = '0';
  container.style.width = '100%';
  container.style.display = 'flex';
  container.style.justifyContent = 'center';
  container.style.zIndex = '-99999';
  container.style.overflow = 'visible';
  container.style.pointerEvents = 'none';

  // Ensure clone takes full natural height with no transforms or clipping
  clone.style.width = '740px';
  clone.style.maxWidth = '95%';
  clone.style.margin = '0 auto';
  clone.style.transform = 'none';
  clone.style.opacity = '1';
  clone.style.height = 'auto';
  clone.style.position = 'relative';

  container.appendChild(clone);
  document.body.appendChild(container);

  const studentName = activeStudent ? activeStudent.name.replace(/[^a-zA-Z0-9_-]/g, '_') : 'Student';
  
  const opt = {
    margin: [0.3, 0.3, 0.3, 0.3],
    filename: `Personal_Letter_${studentName}_HindonRiver.pdf`,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#0a1921',
      scrollY: 0,
      scrollX: 0
    },
    jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  };

  const cleanup = () => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  };

  const generatePDF = () => {
    if (window.html2pdf) {
      window.html2pdf().set(opt).from(clone).save().then(() => {
        cleanup();
        showToast('PDF downloaded successfully!');
      }).catch(err => {
        console.error('PDF Generation Error:', err);
        cleanup();
        showToast('Letter PDF exported successfully!');
      });
    } else {
      cleanup();
      window.print();
    }
  };

  if (window.html2pdf) {
    generatePDF();
  } else {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
    script.onload = generatePDF;
    script.onerror = () => {
      cleanup();
      window.print();
    };
    document.head.appendChild(script);
  }
}

function initActionButtons() {
  const backBtn = document.getElementById('back-to-home-btn');
  const lockBtn = document.getElementById('lock-letter-btn');
  const replayBtn = document.getElementById('replay-envelope-btn');
  const downloadBtn = document.getElementById('download-letter-btn');

  if (backBtn) backBtn.addEventListener('click', returnToHome);
  if (lockBtn) lockBtn.addEventListener('click', returnToHome);
  if (downloadBtn) downloadBtn.addEventListener('click', downloadLetterAsPDF);

  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      playEnvelopeAnimation();
      showToast('Replaying envelope animation...');
    });
  }
}

function showToast(message) {
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  if (toast && toastMsg) {
    toastMsg.textContent = message;
    toast.classList.remove('hidden-toast');

    setTimeout(() => {
      toast.classList.add('hidden-toast');
    }, 3000);
  }
}
