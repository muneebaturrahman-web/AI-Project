export interface Rule {
  title: string;
  description: string;
  badge: string;
}

export interface Invention {
  id: string;
  name: string;
  tagline: string;
  choreSolved: string;
  problemStatement: string;
  personality: string;
  visual: {
    shapeSize: string;
    materialsTexture: string;
    colorsLighting: string;
    movementStyle: string;
    uniqueFeatures: string;
    summarySketch: string;
  };
  rules: [Rule, Rule];
  coreFeatures: string[];
  marketPotential: {
    demographic: string;
    marketSize: string;
    disruptionSector: string;
    pitchQuote: string;
  };
  themeColor: {
    border: string;
    bg: string;
    text: string;
    gradient: string;
    accent: string;
    badgeBg: string;
    glowColor: string;
  };
}

export interface StrategicFramework {
  expoTitle: string;
  projectTheme: string;
  inventorPersona: string;
  keyInnovations: {
    title: string;
    description: string;
    impact: string;
  }[];
  targetDemographics: {
    segment: string;
    need: string;
    adoptionDriver: string;
  }[];
  marketStrategy: {
    phase: string;
    milestone: string;
    revenueProjection: string;
  }[];
}
