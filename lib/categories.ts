export interface CategoryInfo {
  slug: string;
  name: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  introContent: string;
  metaKeywords: string[];
  icon: string;
}

export const CATEGORIES: Record<string, CategoryInfo> = {
  action: {
    slug: 'action',
    name: 'Action',
    h1: 'Action Games - Play Free Fast-Paced Browser Games',
    seoTitle: 'Free Action Games - Play Online Action Games',
    seoDescription:
      'Immerse yourself in top-rated free action games on PlayGemo. Battle opponents, survive combat arenas, and tackle high-intensity browser missions without downloads.',
    introContent:
      'Step into the action with our handpicked library of combat, shooting, platformer, and battle games. Whether you want to test your reflexes against alien invasions, master sword duels, or lead special-ops rescue missions, our action games deliver zero-lag, instant browser fun directly on desktop and mobile devices.',
    metaKeywords: ['action games', 'free action browser games', 'online combat games', 'arcade action'],
    icon: 'Sword',
  },
  racing: {
    slug: 'racing',
    name: 'Racing',
    h1: 'Racing Games - High-Speed Online Driving & Moto Games',
    seoTitle: 'Free Racing Games - Drive Fast Cars & Bikes Online',
    seoDescription:
      'Burn rubber in free online racing games on PlayGemo. Compete in high-speed supercar circuits, drift tracks, and stunt bike challenges directly in your browser.',
    introContent:
      'Feel the adrenaline of hyper-speed motorsport racing. PlayGemo offers an exciting roster of driving simulations, 3D drift tournaments, stunt motorcycle trials, and off-road rallies. Experience responsive vehicle physics, upgrade your custom rides, and race against the clock to set global track records.',
    metaKeywords: ['racing games', 'car games', 'moto x3m', 'free driving games online', 'drift games'],
    icon: 'Car',
  },
  puzzle: {
    slug: 'puzzle',
    name: 'Puzzle',
    h1: 'Puzzle Games - Free Logic, Brain Teasers & Match Games',
    seoTitle: 'Free Puzzle Games - Play Brain Games & Logic Puzzles',
    seoDescription:
      'Exercise your mind with free online puzzle games on PlayGemo. Solve logic challenges, match-3 puzzles, escape rooms, and brain teasers instantly in your browser.',
    introContent:
      'Sharpen your cognitive thinking, problem-solving skills, and pattern recognition with our premium collection of online puzzle games. From mathematical grids and tile-matching wonders to spatial memory trials, explore intellectual puzzles that entertain and educate players of all ages.',
    metaKeywords: ['puzzle games', 'brain games', 'logic puzzles', 'free online matching games'],
    icon: 'Brain',
  },
  sports: {
    slug: 'sports',
    name: 'Sports',
    h1: 'Sports Games - Free Online Soccer, Cricket & Basketball',
    seoTitle: 'Free Sports Games - Play Soccer, Cricket & Basketball',
    seoDescription:
      'Play championship sports games online for free on PlayGemo. Lead your team to victory in soccer penalty shootouts, cricket tournaments, and basketball shootouts.',
    introContent:
      'Experience the stadium roar and high-stakes tournament pressure with PlayGemo sports games. Score clutch goals in international soccer leagues, hit match-winning sixes in cricket, or sink buzzer-beater three-pointers on the basketball court. Designed for fluid play on both touchscreens and keyboards.',
    metaKeywords: ['sports games', 'online cricket games', 'soccer games free', 'basketball games browser'],
    icon: 'Trophy',
  },
  adventure: {
    slug: 'adventure',
    name: 'Adventure',
    h1: 'Adventure Games - Free Exploration & Quest Games',
    seoTitle: 'Free Adventure Games - Explore Worlds & Solve Quests',
    seoDescription:
      'Embark on unforgettable journeys in free online adventure games on PlayGemo. Explore ancient dungeons, mysterious realms, and narrative quests in your browser.',
    introContent:
      'Venture into mystical islands, uncharted dungeons, and sprawling fantasy worlds. Our adventure games blend storytelling with environmental puzzles, character progression, and discovery. No lengthy installs or high-end graphics cards required—start your heroic quest right away.',
    metaKeywords: ['adventure games', 'quest games online', 'exploration games', 'browser rpg'],
    icon: 'Compass',
  },
  arcade: {
    slug: 'arcade',
    name: 'Arcade',
    h1: 'Arcade Games - Classic & Modern Browser Arcade Fun',
    seoTitle: 'Free Arcade Games - Play Retro & Modern Arcade Hits',
    seoDescription:
      'Relive the golden era of gaming with free online arcade games on PlayGemo. Quick reflexes, retro aesthetics, and addictive challenges in your browser.',
    introContent:
      'Experience nostalgic and modern arcade favorites right in your web browser. Score high combos, collect power-ups, and enjoy instant retro gameplay on desktop and mobile.',
    metaKeywords: ['arcade games', 'retro games', 'free online arcade', 'browser arcade'],
    icon: 'Gamepad2',
  },
  shooting: {
    slug: 'shooting',
    name: 'Shooting',
    h1: 'Shooting Games - Target Practice & Tactical Combat',
    seoTitle: 'Free Shooting Games - Play Online Gun & Sniper Games',
    seoDescription:
      'Test your aim in free online shooting games on PlayGemo. Target snipers, FPS combat arenas, and tactical browser shooters.',
    introContent:
      'Lock and load in our shooting games catalog. Precision crosshair aiming, weapon upgrades, and thrilling battles directly in your browser.',
    metaKeywords: ['shooting games', 'gun games', 'sniper online', 'fps browser games'],
    icon: 'Crosshair',
  },
  '3d': {
    slug: '3d',
    name: '3D',
    h1: '3D Games - Immersive Three-Dimensional Browser Games',
    seoTitle: 'Free 3D Games - Play Immersive 3D Games Online',
    seoDescription:
      'Play stunning 3D browser games on PlayGemo. Realistic physics, 3D worlds, and high-performance WebGL graphics with zero installs.',
    introContent:
      'Immerse yourself in rich 3D graphics powered by modern WebGL technology. Enjoy responsive cameras, detailed environments, and spatial depth.',
    metaKeywords: ['3d games', 'webgl games', 'three dimensional games', '3d browser games'],
    icon: 'Box',
  },
};

// Core primary navigation category slugs
export const PRIMARY_CATEGORY_SLUGS = ['action', 'racing', 'puzzle', 'sports', 'adventure'];

export const VALID_CATEGORY_SLUGS = Object.keys(CATEGORIES);

export function getCategoryBySlug(slug: string): CategoryInfo | null {
  const normalized = (slug || '').toLowerCase().trim();
  if (CATEGORIES[normalized]) {
    return CATEGORIES[normalized];
  }

  // Allow recognized alphanumeric categories from the feed dynamically
  if (/^[a-z0-9-]+$/.test(normalized) && normalized.length >= 2 && normalized.length <= 30) {
    const formattedName = normalized
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

    return {
      slug: normalized,
      name: formattedName,
      h1: `${formattedName} Games - Play Free Online`,
      seoTitle: `Free ${formattedName} Games - Play Online`,
      seoDescription: `Play free online ${formattedName.toLowerCase()} games on PlayGemo. Discover exciting titles directly in your browser with zero downloads.`,
      introContent: `Explore our collection of free ${formattedName.toLowerCase()} games. Optimized for quick loading and smooth browser gameplay on desktop, tablet, and mobile.`,
      metaKeywords: [`${normalized} games`, `free ${normalized} games`, 'online browser games'],
      icon: 'Gamepad2',
    };
  }

  return null;
}
