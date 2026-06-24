import { Invention, StrategicFramework } from './types';

export const INVENTIONS: Invention[] = [
  {
    id: 'snooper-scoop',
    name: 'SNOOPER-SCOOPâ¢ 9000',
    tagline: 'The Autonomous Lost-Item Bloodhound & Instant Clutter Leviter',
    choreSolved: 'Rapidly locating misplaced daily essentials (keys, glasses, remotes) & returning rogue floor clutter to designated owner bins.',
    problemStatement: 'The average household loses 2.5 hours a week frantically hunting for misplaced items, while surface clutter creates constant friction and domestic disputes over who left their belongings behind.',
    personality: 'Enthusiastic, hyper-loyal cyber-retriever with a jubilant, encouraging digital bark and an eager-to-please wagging optical sensor.',
    visual: {
      shapeSize: 'A streamlined, low-profile aerodynamic teardrop chassis roughly the size of a standard 4-slice toaster (12 inches long, 8 inches wide, 6 inches tall).',
      materialsTexture: 'Polished aerospace-grade brushed titanium outer shell wrapped in a shock-absorbing, velvety matte-cyan silicone bumper ring that glides smoothly along baseboards without scuffing.',
      colorsLighting: 'Iridescent pearl-white armor accented by dual pulsing neon-cyan photon channels down its spine. Its front face sports two expressive, wide-aperture glowing amber LED lenses that dilate with joyful curiosity when scanning.',
      movementStyle: 'Frictionless omnidirectional gliding powered by underneath magnetic levitation micro-spheres, allowing it to bank silently into tight sofa crevices like a miniature futuristic hover-craft.',
      uniqueFeatures: 'A feather-touch articulated carbon-fiber "proboscis gripper" capable of pinching a tiny coin or lifting a heavy tablet with zero scuffing, paired with an overhead holographic beacon that projects a crisp green **"TARGET ACQUIRED"** halo onto the floor around found objects.',
      summarySketch: 'A low-slung pearl white hover-teardrop sporting glowing amber camera eyes, a cyan silicone bumper halo, and a gentle telescoping carbon arm beaming a green targeting reticle.'
    },
    rules: [
      {
        title: 'Rule 1: The 45-Second Equal Priority Search Quota',
        badge: 'Maximum Speed & Absolute Fairness',
        description: 'Upon receiving a search query via voice or app tag, **Snooper-Scoop** must sweep all high-traffic household zones within **exactly 45 seconds** using thermal-LiDAR mapping. It must allocate an **identical daily search priority quota** to every household resident, ensuring a childâs lost toy dinosaur receives the exact same rapid detection speed as a parentâs car keys.'
      },
      {
        title: 'Rule 2: The Zero-Collision Bio-Yield Protocol',
        badge: 'Ironclad Safety & Gentle Handling',
        description: 'When gripping any retrieved household item, the carbon proboscis must regulate delicate tactile pressure to **prevent structural stress**. Furthermore, its propulsion drive must maintain **absolute human and pet right-of-way**, triggering an instantaneous magnetic dampening freeze if any living being or fragile heirloom enters within a **24-inch safety perimeter**.'
      }
    ],
    coreFeatures: [
      '**LiDAR Thermal-Mesh Mapping**: Indexes the 3D spatial coordinates of up to 5,000 household items in real-time.',
      '**Holographic Reticle Projection**: Instantly illuminates hidden objects under couches or cushions with a green laser ring.',
      '**Auto-Return Clutter Bins**: Automatically ferries unassigned floor items into personalized resident wall-lockers.',
      '**Sonic Jubilation Chimes**: Emits cheerful, rewarding harmonic arpeggios whenever a frustrating search concludes successfully.'
    ],
    marketPotential: {
      demographic: 'Busy modern families, active toddlers prone to scattering toys, elderly residents requiring memory assistance, and shared roommate apartments.',
      marketSize: '$4.8 Billion Global Household Productivity & Smart Tracking Sector',
      disruptionSector: 'Replaces passive Bluetooth tracker tags with active, autonomous physical retrieval robotics.',
      pitchQuote: '"Stop searching. Start living. Let Snooper-Scoop fetch your sanity in under a minute!"'
    },
    themeColor: {
      border: 'border-cyan-500/30',
      bg: 'bg-cyan-950/20',
      text: 'text-cyan-400',
      gradient: 'from-cyan-500 to-blue-600',
      accent: 'cyan',
      badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
      glowColor: 'shadow-cyan-500/20'
    }
  },
  {
    id: 'flora-sprite',
    name: 'FLORA-SPRITEâ¢ 3000',
    tagline: 'The Bio-Luminescent Botanical Alchemist & Aerial Leaf Polisher',
    choreSolved: 'Eliminates houseplant mortality by delivering custom micro-dosed nutrient mists, performing electrostatic leaf dusting, & purifying room air humidity.',
    problemStatement: 'Over 67% of indoor plants die from incorrect watering regimens or stagnant indoor dust blocking stomata, while dry indoor heating degrades home air quality.',
    personality: 'Serene, meditative, whispering forest sylph that communicates in soothing ambient wind chimes and calming bioluminescent color pulses.',
    visual: {
      shapeSize: 'A floating geometric hexagonal crystalline orb approximately the size of a fresh grapefruit (6.5 inches across).',
      materialsTexture: 'Translucent frosted emerald bio-glass casing revealing delicate golden copper micro-filigree circuitry inside, banded by an organic hand-woven sustainable bamboo equatorial ring.',
      colorsLighting: 'Deep chlorophyll green shell suffused with an internal warm-gold bioluminescent core that gently breathes at 6 breaths per minute, mimicking deep human relaxation.',
      movementStyle: 'Sub-decibel silent aerial levitation driven by ion-wind micro-thrusters, drifting gracefully from shelf to windowsill like a slow-moving hummingbird or floating woodland lantern.',
      uniqueFeatures: 'Three gossamer-thin telescoping titanium misting stamens that unfold like orchid petals to deliver precision root dew, combined with a rotating electrostatic feather-wisp tail that gently attracts dust particles off delicate foliage without bruising a single leaf.',
      summarySketch: 'A glowing emerald hexagonal glass sphere floating on ion currents, wrapped in bamboo, extending golden misting petals over a potted monstera.'
    },
    rules: [
      {
        title: 'Rule 1: Metabolic Equity & Room Rotation Matrix',
        badge: 'Fairness & Biological Precision',
        description: '**Flora-Sprite 3000** must calculate hydration and organic fertilizer dosages strictly based on the **real-time photosynthetic deficit** of each individual specimen. It is programmed to rotate its care patrols **strictly equally** across every family memberâs bedroom and common living area, ensuring a teenagerâs desk cactus thrives just as vibrantly as the living room fiddle-leaf fig.'
      },
      {
        title: 'Rule 2: The Acoustic Stealth & Aerial Evasion Mandate',
        badge: 'Absolute Safety & Unobtrusive Speed',
        description: 'The ion thruster array is strictly hardcoded to never exceed **12 decibels** of operational murmur. If a leaping cat, playful dog, or reaching child enters within **36 inches** of its flight path, the unit must execute a **gentle 3-foot vertical ascent** or dock immediately to a wall sconce, preventing any accidental mid-air collisions.'
      }
    ],
    coreFeatures: [
      '**Stomatal Spectrometry Sensors**: Scans chlorophyll density to diagnose nutrient deficiencies 14 days before visible wilting.',
      '**Electrostatic Dust-Wisp Sweep**: Safely lifts microscopic household dust off broadleaf plants to boost oxygen output by 40%.',
      '**Ionic Micro-Fog Dewing**: Atomizes pure distilled water into 5-micron droplets directly at the root node to prevent soil rot.',
      '**Ambient Air Alchemization**: Continuously filters VOCs from room air while regulating localized indoor humidity.'
    ],
    marketPotential: {
      demographic: 'Urban apartment dwellers, plant-parent millennials, frequent business travelers, indoor herb gardeners, and luxury eco-wellness sanctuaries.',
      marketSize: '$15.2 Billion Global Smart Gardening & Indoor Air Quality Market',
      disruptionSector: 'Transforms static plastic watering cans and messy soil probes into automated, living aerial art.',
      pitchQuote: '"Every leaf polished. Every root nourished. Turn your home into a self-sustaining Eden with zero guesswork."'
    },
    themeColor: {
      border: 'border-emerald-500/30',
      bg: 'bg-emerald-950/20',
      text: 'text-emerald-400',
      gradient: 'from-emerald-500 to-teal-600',
      accent: 'emerald',
      badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
      glowColor: 'shadow-emerald-500/20'
    }
  },
  {
    id: 'origami-origami',
    name: 'ORIGAMI-ORIGAMIâ¢ X1',
    tagline: 'The Hyper-Kinetic Garment Geometrician & Instant Laundry Press',
    choreSolved: 'Taming Mount Laundry: instantly sorting clean piles by resident, folding apparel into mathematically perfect stackable tiles, & pairing unruly socks.',
    problemStatement: 'Folding laundry is universally ranked as the #1 most dreaded repetitive household chore, consuming an estimated 110 hours per household annually while clean laundry sits wrinkling in baskets.',
    personality: 'Meticulous, proud, rhythmic master craftsman who views every tumbled sweatshirt as a fresh canvas for crisp geometric perfection.',
    visual: {
      shapeSize: 'A slim, minimalist architectural wall-slab when resting (36 inches tall, 24 inches wide, just 3.5 inches thin), which unfolds outward into a mesmerizing multi-armed geometric folding loom.',
      materialsTexture: 'Midnight indigo anodized aluminum outer frame lined with anti-static woven wool felt contact plates that eliminate lint buildup and static shock.',
      colorsLighting: 'Deep matte obsidian finish contrasted by razor-sharp geometric magenta optical light guide lines that flash along its folding arms to indicate crease alignment.',
      movementStyle: 'Crisp, staccato, rhythmic mechanical choreographyâunfolding and flipping garments with the lightning-fast synchronized precision of a master origami artist or luxury watch escapement.',
      uniqueFeatures: 'Four telescoping "flex-foil" folding paddles that dynamically stretch from tiny baby socks to king-size fitted sheets, equipped with an integrated UV-C sanitizing press beam that eliminates residual allergens during the final fold.',
      summarySketch: 'An indigo metallic wall monolith unfolding four magenta-trimmed mechanical paddles that swiftly flip and fold a t-shirt into a crisp stackable square.'
    },
    rules: [
      {
        title: 'Rule 1: The 180-Second Basket Equalization Law',
        badge: 'Blazing Speed & Family Fairness',
        description: '**Origami-Origami X1** must complete an entire standard 15-pound laundry pile within **exactly 180 seconds**. It must sort and fold finished items into **strictly equal, dedicated color-coded resident hampers**, guaranteeing that parents, children, and guests all receive their folded apparel simultaneously without laundry favoritism.'
      },
      {
        title: 'Rule 2: The Milli-Torque Resistance Cutoff Safety',
        badge: 'Total Household Safety & Fabric Protection',
        description: 'All mechanical folding actuators are equipped with capacitive thermal sensors. If any paddle encounters a **foreign thermal signature** (like a childâs reaching hand or a curious pet) or resistance exceeding standard denim, the motors must **disengage 100% torque within 1 millisecond**, rendering the arms completely limp and harmless.'
      }
    ],
    coreFeatures: [
      '**Topological Fabric Recognition**: Instantly identifies sleeve orientations, button alignments, and stubborn fitted-sheet corners.',
      '**Crisp-Stack Tile Geometry**: Folds all garments into standardized 9x12 inch modular tiles for effortless drawer filing.',
      '**AI Sock-Match Algorithm**: Scans fabric weave patterns and elasticity to pair orphan socks with 99.9% accuracy.',
      '**UV-C Anti-Static Pressing**: Deodorizes and sanitizes fabrics while neutralizing static electricity without chemical softeners.'
    ],
    marketPotential: {
      demographic: 'Large families with endless laundry cycles, dual-income working parents, boutique hotels, fitness centers, and organization aficionados.',
      marketSize: '$62.5 Billion Major Home Laundry & Garment Care Appliance Market',
      disruptionSector: 'Bridges the frustrating gap between high-speed washing machines and manual wardrobe organization.',
      pitchQuote: '"Never fold another shirt. Experience the hypnotic joy of laundry sorted, folded, and stacked while you sip your coffee!"'
    },
    themeColor: {
      border: 'border-purple-500/30',
      bg: 'bg-purple-950/20',
      text: 'text-purple-400',
      gradient: 'from-purple-500 to-pink-600',
      accent: 'purple',
      badgeBg: 'bg-purple-500/10 text-purple-300 border-purple-500/30',
      glowColor: 'shadow-purple-500/20'
    }
  }
];

export const STRATEGIC_PROPOSAL: StrategicFramework = {
  expoTitle: 'WORLD INNOVATION EXPO 2026: GRAND SHOWCASE',
  projectTheme: 'Design Your Own AI Helper: Practical Micro-Problem Solvers',
  inventorPersona: 'Dr. Zephyr Vance, Chief Autonomous Domestic Architect',
  keyInnovations: [
    {
      title: 'Active Spatial-Physical Robotics',
      description: 'Moving beyond screen-based AI assistants (chatbots) into safe, tactile physical agents that directly manipulate household objects.',
      impact: 'Reduces domestic cognitive load by 85% by automating physical maintenance loops.'
    },
    {
      title: 'Zero-Collision Bio-Yield Actuation',
      description: 'Proprietary sub-millisecond torque release and magnetic dampening systems that guarantee absolute safety around children and pets.',
      impact: 'Removes the historic consumer fear of heavy household robotics.'
    },
    {
      title: 'Equitable Family Priority Scheduling',
      description: 'Hardcoded algorithmic fairness that prevents parental or sibling monopolization of robotic assistance.',
      impact: 'Foster family harmony and equitable domestic labor distribution.'
    }
  ],
  targetDemographics: [
    {
      segment: 'Modern Busy Families',
      need: 'Eliminating the 15+ weekly hours spent searching for items, watering plants, and folding laundry.',
      adoptionDriver: 'Instant time reclamation and reduction in chore-related stress.'
    },
    {
      segment: 'Elderly & Accessible Living',
      need: 'Physical object retrieval without bending, lifting heavy laundry, or managing complex watering cans.',
      adoptionDriver: 'Enhanced independent living and safety assurance.'
    },
    {
      segment: 'Eco-Conscious Urban Professionals',
      need: 'Maintaining thriving indoor biophilia (plants) and clean living environments amidst heavy travel schedules.',
      adoptionDriver: 'Aesthetic futuristic design paired with organic plant longevity.'
    }
  ],
  marketStrategy: [
    {
      phase: 'Phase 1: Expo Debut & Pilot Testing (Q3 2026)',
      milestone: 'Deploy 500 prototype units across curated smart-home testbeds in Tokyo, London, and San Francisco.',
      revenueProjection: '$2.5M Pilot Seed & Pre-Order Reservation Validation'
    },
    {
      phase: 'Phase 2: Direct-to-Consumer Flagship Launch (Q1 2027)',
      milestone: 'Mass manufacturing of standard consumer units with modular skin customizations and easy app pairing.',
      revenueProjection: '$85M Year 1 Consumer Hardware ARR'
    },
    {
      phase: 'Phase 3: Enterprise & Hospitality Expansion (Q4 2027)',
      milestone: 'Custom fleet deployments for boutique hotels, assisted living facilities, and luxury residential complexes.',
      revenueProjection: '$340M Projected Multi-Year Ecosystem Market Capture'
    }
  ]
};
