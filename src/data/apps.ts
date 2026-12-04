export interface AppEntry {
  name: string;
  slug: string;
  description: {
    es: string;
    en: string;
  };
  /**
   * live: online and finished · building: online but still under construction · soon: not deployed yet
   */
  status: "live" | "building" | "soon";
  /** Technologies shown on the portfolio card */
  stack?: string[];
  /** External link (e.g. a store page) when the app doesn't live at https://<slug> */
  url?: string;
}

export const apps: AppEntry[] = [
  {
    name: "Portfolio",
    slug: "javiermorcillonuevo.com",
    description: {
      es: "Mi portfolio actual mientras trabajo en el nuevo, que ya está en marcha.",
      en: "My current portfolio while I work on the new one, which is already in the works.",
    },
    status: "live",
  },
  {
    name: "MetaPulse",
    slug: "metapulse.minim-labs.app",
    description: {
      es: "El meta de Pokémon Champions en tiempo real.",
      en: "The Pokémon Champions meta in real time.",
    },
    status: "live",
    stack: ["Astro", "Svelte", "Tailwind", "SQLite", "Node.js", "Docker"],
  },
  {
    name: "BattleLens",
    slug: "battlelens.minim-labs.app",
    description: {
      es: "Ficha instantánea del Pokémon rival para juegos de Pokémon en cualquier emulador de PC.",
      en: "Instant info card for your opponent in Pokémon games, on any PC emulator.",
    },
    status: "live",
    stack: ["Python", "PyQt6", "Windows OCR", "NumPy", "PyInstaller"],
  },
  {
    name: "Cliffhanger",
    slug: "cliffhanger.minim-labs.app",
    description: {
      es: "Sigue tus series y películas: qué capítulo toca, próximos estrenos y avisos cuando llegan a una plataforma.",
      en: "Track your shows and movies: which episode is next, upcoming releases and alerts when they land on a platform.",
    },
    status: "live",
    stack: ["TypeScript", "React", "Hono", "SQLite", "Web Push", "Docker"],
  },
  {
    name: "CeArt",
    slug: "ceart.minim-labs.app",
    description: {
      es: "Un juego de palabras en el que ganáis cuando vuestras mentes coinciden.",
      en: "A word game where you win when your thoughts match.",
    },
    status: "building",
    stack: ["Node.js", "Socket.IO", "JavaScript", "Tailwind", "fastText", "Docker"],
  },
  {
    name: "Fishduction",
    slug: "fishduction.minim-labs.app",
    description: {
      es: "Juego arcade de pesca alienígena para móvil: abduce monstruos y derríbalos a tiros en el aire.",
      en: "Alien fishing arcade game for mobile: abduct monsters and blast them out of the sky.",
    },
    status: "live",
    url: "https://play.google.com/store/apps/details?id=app.minimlabs.fishduction",
    stack: ["TypeScript", "Phaser", "Vite", "Capacitor", "Firebase", "AdMob"],
  },
  {
    name: "ARC Raiders Database",
    slug: "arc-raiders-database.minim-labs.app",
    description: {
      es: "Simple base de datos para el juego ARC Raiders donde puedes visualizar los objetos, sus reciclajes y como se crean. Aparte de misiones y mejores de campamento.",
      en: "A simple database for the game ARC Raiders where you can view items, their recycling options, and how they're created. It also includes missions and camp upgrades.",
    },
    status: "live",
  }
];

export function appUrl(app: AppEntry): string {
  return app.url ?? `https://${app.slug}`;
}
