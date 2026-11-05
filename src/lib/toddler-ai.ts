export type ToddlerTopic =
  | "Phonics"
  | "Nursery rhymes"
  | "Counting 1 to 10"
  | "Animal sounds"
  | "Colors"
  | "Shapes"
  | "Routines"
  | "Bedtime"
  | "Emotions & Manners";

export type AgeGroup = "1-2 years" | "2-3 years" | "3-5 years";
export type NarratorTone = "soft" | "cheerful" | "sing" | "bedtime";
export type VisualStyle = "3d_pixar" | "pastel_watercolor" | "vibrant_2d" | "claymation";

export interface ToddlerScene {
  sceneNumber: number;
  voiceover: string;
  visualPrompt: string;
  suggestedDurationSeconds: number;
  emoji: string;
  actionCue?: string;
  soundEffect?: string;
  bgColor?: string;
}

export interface ToddlerScript {
  id: string;
  title: string;
  topic: ToddlerTopic;
  ageGroup: AgeGroup;
  tone: NarratorTone;
  visualStyle: VisualStyle;
  scenes: ToddlerScene[];
  totalDurationSeconds: number;
  suggestedTitle: string;
  description: string;
  hashtags: string[];
  emoji: string;
  learningGoal: string;
}

export const toddlerTopicList: { topic: ToddlerTopic; emoji: string; description: string; sampleIdeas: string[] }[] = [
  {
    topic: "Animal sounds",
    emoji: "🦁",
    description: "Farm, safari, and pet animal sounds with fun guessing games",
    sampleIdeas: [
      "What does the friendly cow say?",
      "Little lion learns to roar",
      "Quack quack ducklings by the pond",
      "Jungle animals marching to the beat",
    ],
  },
  {
    topic: "Counting 1 to 10",
    emoji: "🔢",
    description: "Counting cheerful bouncing objects, fingers, and animal friends",
    sampleIdeas: [
      "1, 2, 3 smiling red apples",
      "5 little jumping monkeys",
      "Counting 10 twinkling golden stars",
      "Fingers high-five countdown",
    ],
  },
  {
    topic: "Phonics",
    emoji: "🔤",
    description: "Letter names, phonics sounds, and bouncing alphabet objects",
    sampleIdeas: [
      "Letter B bounce: Ball, Bear, Banana",
      "Letter S says hiss like a snake",
      "Letter M munching sweet mangoes",
      "A is for Apple, crunch crunch crunch",
    ],
  },
  {
    topic: "Nursery rhymes",
    emoji: "⭐",
    description: "Modern, rhythmic vertical takes on beloved nursery rhymes",
    sampleIdeas: [
      "Twinkle Twinkle Little Star vertical remix",
      "Wheels on the Bus go round and round",
      "Baa Baa Black Sheep colorful wool",
      "Humpty Dumpty soft safe landing",
    ],
  },
  {
    topic: "Colors",
    emoji: "🌈",
    description: "Vibrant color recognition with everyday toddler objects",
    sampleIdeas: [
      "Where is the bright yellow sun?",
      "Rainbow party: Red, Blue, Green, Yellow",
      "Mixing colors to make purple magic",
      "Little red fire truck and big yellow duck",
    ],
  },
  {
    topic: "Shapes",
    emoji: "🔺",
    description: "Spotting circles, triangles, stars, and squares around the room",
    sampleIdeas: [
      "Circle wheels, square windows, star in sky",
      "Triangle slice of yummy cheese",
      "Round round donut rolling down",
      "Shapes building a cute little house",
    ],
  },
  {
    topic: "Routines",
    emoji: "🪥",
    description: "Healthy habits made delightful and encouraging",
    sampleIdeas: [
      "Brush brush brush your teeth smile",
      "Wash your hands with bubble foam",
      "Put on your little red shoes",
      "Time to tidy up the toy box",
    ],
  },
  {
    topic: "Bedtime",
    emoji: "🌙",
    description: "Calm, gentle lullaby stories to wind down for sweet sleep",
    sampleIdeas: [
      "Goodnight little teddy bear",
      "Moon is smiling over the baby animals",
      "Counting sleepy sheep jumping over clouds",
      "Quiet stars whisper sweet dreams",
    ],
  },
  {
    topic: "Emotions & Manners",
    emoji: "💖",
    description: "Saying please, thank you, big smiles, and gentle hugs",
    sampleIdeas: [
      "Magic words: Please and Thank You",
      "When you feel happy and you know it",
      "Big warm hugs for mommy and daddy",
      "Sharing yummy crayons with friends",
    ],
  },
];

export const visualStyleOptions: { id: VisualStyle; name: string; preview: string; promptSuffix: string }[] = [
  {
    id: "3d_pixar",
    name: "3D Disney/Pixar Style",
    preview: "✨ Soft 3D CGI, vibrant lighting, friendly rounded characters",
    promptSuffix: "in the style of a modern 3D Pixar animation, high detail, volumetric soft morning lighting, vibrant kid-friendly pastel color palette, ultra cute rounded shapes, 9:16 vertical composition, 8k render, octane render style",
  },
  {
    id: "pastel_watercolor",
    name: "Pastel Storybook",
    preview: "🎨 Gentle watercolor washes, soothing textures, bedtime calm",
    promptSuffix: "children's picture storybook illustration, gentle pastel watercolor wash, soft paper texture, heartwarming hand-drawn aesthetics, soothing hues, whimsical and comforting, 9:16 vertical composition",
  },
  {
    id: "vibrant_2d",
    name: "Vibrant 2D Cutout",
    preview: "🌟 Bold clean lines, bright primary colors, high contrast",
    promptSuffix: "playful 2D vector animation style, bold outlines, vivid saturated primary colors, clean modern flat design, cute high-contrast shapes, perfect for baby visual stimulation, 9:16 aspect ratio",
  },
  {
    id: "claymation",
    name: "Cute Claymation",
    preview: "🧸 Tactile plasticine, felt textures, handmade warmth",
    promptSuffix: "tactile stop-motion claymation style, cute handcrafted plasticine models, soft felt studio lighting, miniature toy aesthetic, warm comforting textures, 9:16 vertical frame",
  },
];

export const toneProfiles: Record<NarratorTone, { label: string; pitch: number; rate: number; emoji: string; desc: string }> = {
  soft: { label: "Soft & Gentle", pitch: 1.1, rate: 0.85, emoji: "🌸", desc: "Warm, whisper-like, soothing bedtime tone" },
  cheerful: { label: "Cheerful & Bouncy", pitch: 1.25, rate: 0.95, emoji: "☀️", desc: "Upbeat preschool teacher, full of smiles" },
  sing: { label: "Sing-Song Playful", pitch: 1.2, rate: 0.9, emoji: "🎶", desc: "Musical cadence with playful rhythm" },
  bedtime: { label: "Calm Bedtime", pitch: 0.95, rate: 0.75, emoji: "🌙", desc: "Ultra-relaxed, slow and comforting" },
};

// Generates high quality toddler scripts based on curriculum templates
export function generateToddlerScript(options: {
  topic: ToddlerTopic;
  customIdea?: string;
  ageGroup?: AgeGroup;
  tone?: NarratorTone;
  visualStyle?: VisualStyle;
  sceneCount?: number;
}): ToddlerScript {
  const topic = options.topic;
  const idea = options.customIdea?.trim() || "";
  const ageGroup = options.ageGroup || "2-3 years";
  const tone = options.tone || "cheerful";
  const visualStyle = options.visualStyle || "3d_pixar";
  const sceneCount = options.sceneCount || 4;

  const styleConfig = visualStyleOptions.find((v) => v.id === visualStyle) ?? visualStyleOptions[0]!;
  const styleSuffix = styleConfig.promptSuffix;

  // Curated templates tailored per topic
  switch (topic) {
    case "Animal sounds": {
      const subject = idea || "Friendly Farm Animals";
      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `${subject} · What Does It Say?`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `What Does The Animal Say? 🐮 Animal Sounds for Toddlers #Shorts`,
        description: `Join ChinuTV for a fun animal sound game! Can your toddler guess the animal sounds? Sing and learn together! #Shorts #AnimalSounds #ToddlerFun #ChinuTV`,
        hashtags: ["#Shorts", "#AnimalSounds", "#ToddlerLearning", "#ChinuTV", "#PreschoolFun"],
        emoji: "🐮",
        learningGoal: "Auditory discrimination, vocabulary building, animal recognition",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: "Look at the big green meadow! Who is hiding behind the red barn? Peek-a-boo!",
            visualPrompt: `Smiling friendly cartoon baby cow peeking out from behind a classic red barn, sunny rolling hills, puffy clouds, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🌾",
            soundEffect: "Giggle & soft rustle",
            bgColor: "from-amber-200 to-emerald-200",
          },
          {
            sceneNumber: 2,
            voiceover: "It's a happy cow! Big black and white spots! What does the cow say? MOO-MOO!",
            visualPrompt: `Close-up of a delightful baby calf chewing a golden flower, smiling big, sparkling eyes, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🐮",
            actionCue: "Say Moo together!",
            soundEffect: "Mooo Mooo sound effect",
            bgColor: "from-sky-200 to-indigo-100",
          },
          {
            sceneNumber: 3,
            voiceover: "Listen! Quack quack quack! Here come three yellow baby ducklings splashing in the water!",
            visualPrompt: `Three bright fluffy yellow ducklings paddling in a crystalline blue pond with floating pink water lilies, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🦆",
            actionCue: "Flap wings like ducklings",
            soundEffect: "Water splash & quack quack",
            bgColor: "from-cyan-100 to-blue-200",
          },
          {
            sceneNumber: 4,
            voiceover: "Yay! You named all the animals! Clap your little hands! See you next time, bye-bye!",
            visualPrompt: `All friendly farm animals gathered smiling together under a vibrant rainbow, waving hooves and paws, joyful confetti falling, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🎉",
            actionCue: "Clap clap hands!",
            soundEffect: "Cheerful xylophone melody",
            bgColor: "from-pink-100 to-yellow-100",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Counting 1 to 10": {
      const subject = idea || "Bouncing Red Apples";
      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `Counting 1 to 5 with ${subject}`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `Count 1 to 5! 🍎 Easy Counting Song for Toddlers #Shorts`,
        description: `Learn numbers 1 to 5 with ChinuTV! Fun bouncing visuals and cheerful counting for babies and toddlers. #Shorts #CountingForKids #Numbers`,
        hashtags: ["#Shorts", "#Numbers1to10", "#ToddlerCounting", "#ChinuTV"],
        emoji: "🍎",
        learningGoal: "Number recognition 1-5, one-to-one correspondence",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: "Hello little friend! Look up in the big green tree! Let's count the sweet red apples!",
            visualPrompt: `Huge whimsical cartoon apple tree with smiling face, emerald leaves, soft sunbeams filtering through, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🌳",
            soundEffect: "Sparkling chime sound",
            bgColor: "from-emerald-100 to-lime-200",
          },
          {
            sceneNumber: 2,
            voiceover: "One! Two! Two big shiny apples bouncing: Boing, boing!",
            visualPrompt: `Two bright red cartoon apples with cute eyes and leaf hats bouncing joyfully on soft green grass, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🍎",
            actionCue: "Hold up 2 fingers",
            soundEffect: "Boing boing bounce sound",
            bgColor: "from-red-100 to-amber-100",
          },
          {
            sceneNumber: 3,
            voiceover: "Three, four, and FIVE! Five little apples smiling right at you! Can you count with me? 1, 2, 3, 4, 5!",
            visualPrompt: `Five colorful smiling apples in a row numbered 1, 2, 3, 4, 5 with glowing golden numbers floating above them, ${styleSuffix}`,
            suggestedDurationSeconds: 9,
            emoji: "🔢",
            actionCue: "High-five the screen!",
            soundEffect: "Ascending marimba notes",
            bgColor: "from-yellow-100 to-orange-100",
          },
          {
            sceneNumber: 4,
            voiceover: "High five! You are a counting superstar! High five the screen! Yay!",
            visualPrompt: `Golden sparkling superstar character giving a high five, surrounded by glowing stars and happy jumping fruits, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "⭐",
            actionCue: "Big high-five!",
            soundEffect: "Tada fan-fare & applause",
            bgColor: "from-purple-100 to-pink-100",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Phonics": {
      const subject = idea || "Letter B Bounce";
      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `Phonics Fun · Letter B says Buh-Buh!`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `Letter B Phonics Song! 🅱️ B is for Ball & Bear #Shorts`,
        description: `Buh-buh-bounce with the Letter B on ChinuTV! Perfect phonemic awareness for 1-4 year olds. #Shorts #PhonicsSong #Alphabet`,
        hashtags: ["#Shorts", "#PhonicsSong", "#AlphabetForKids", "#ChinuTV"],
        emoji: "🅱️",
        learningGoal: "Letter B recognition, /b/ phoneme sound production",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: "Look who's dancing! It's big bright Letter B! What sound does B make? Buh, buh, buh!",
            visualPrompt: `Large friendly 3D Letter B character with soft cartoon eyes and sneakers tapping its feet to music, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🅱️",
            soundEffect: "Bass drum thumps (buh buh)",
            bgColor: "from-blue-200 to-indigo-100",
          },
          {
            sceneNumber: 2,
            voiceover: "B is for BALL! A big bouncy colorful beach ball! Bounce, bounce, bounce!",
            visualPrompt: `A vibrant striped beach ball bouncing high into a sunny sky with fluffy smiling clouds, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "⚽",
            actionCue: "Bounce up and down!",
            soundEffect: "Rubber bounce sound",
            bgColor: "from-cyan-100 to-amber-100",
          },
          {
            sceneNumber: 3,
            voiceover: "B is for BEAR! A cute brown teddy bear eating sweet yellow bananas! Yum yum!",
            visualPrompt: `Adorably fluffy baby teddy bear holding a peeled banana with a happy face, sitting in a flower patch, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🧸",
            actionCue: "Say Yum Yum!",
            soundEffect: "Cute teddy giggle",
            bgColor: "from-amber-100 to-yellow-200",
          },
          {
            sceneNumber: 4,
            voiceover: "Buh buh Ball, buh buh Bear! You know the letter B! Great job, friend!",
            visualPrompt: `Letter B, the bouncy ball, and the teddy bear hugging together, sparkling stars radiating outward, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🌟",
            actionCue: "Wave goodbye to Letter B!",
            soundEffect: "Cheerful glockenspiel finish",
            bgColor: "from-teal-100 to-sky-200",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Colors": {
      const subject = idea || "Rainbow Colors Safari";
      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `Rainbow Colors · Finding Colors Everywhere`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `What Color Is It? 🌈 Learn Colors for Toddlers #Shorts`,
        description: `Red, Yellow, Blue and Green! Explore bright colors with ChinuTV. Easy color identification for toddlers. #Shorts #LearnColors`,
        hashtags: ["#Shorts", "#LearnColors", "#ToddlerFun", "#ChinuTV"],
        emoji: "🌈",
        learningGoal: "Primary and secondary color identification",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: "Look at the big bright rainbow stretching across the sky! What colors can we spot today?",
            visualPrompt: `Huge arching soft pastel rainbow over rolling grassy hills with cotton-candy clouds, warm golden light, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🌈",
            soundEffect: "Magical fairy harp sweep",
            bgColor: "from-pink-100 to-sky-100",
          },
          {
            sceneNumber: 2,
            voiceover: "RED! Look at the shiny red strawberry! Juicy and sweet! Can you say RED?",
            visualPrompt: `Giant juicy cartoon strawberry with tiny gold seeds and a smiling face, bright vibrant red against a mint background, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🍓",
            actionCue: "Say RED!",
            soundEffect: "Chime pop",
            bgColor: "from-rose-100 to-red-200",
          },
          {
            sceneNumber: 3,
            voiceover: "YELLOW! Here comes the warm, happy sun! Beaming bright and yellow like a buttercup!",
            visualPrompt: `Cheerful smiling sun wearing cute sunglasses surrounded by dancing yellow sunflowers, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "☀️",
            actionCue: "Make a big round sun with arms",
            soundEffect: "Warm bell chime",
            bgColor: "from-yellow-100 to-amber-200",
          },
          {
            sceneNumber: 4,
            voiceover: "BLUE like the ocean! GREEN like the trees! You found all the colors today! Wonderful!",
            visualPrompt: `Cute sailboat on blue waves next to lush green trees under a rainbow, animated colorful sparkles, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🎨",
            actionCue: "Clap for colors!",
            soundEffect: "Celebratory tune",
            bgColor: "from-emerald-100 to-cyan-200",
          },
        ].slice(0, sceneCount),
      };
    }

    default: {
      const subject = idea || topic;
      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `${subject} · Fun Learning Short!`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `${subject} for Toddlers! 🧸 Fun Learning #Shorts`,
        description: `Let's explore ${subject.toLowerCase()} together with ChinuTV! Cute visuals, easy words, and smiling adventures. #Shorts #ToddlerFun`,
        hashtags: ["#Shorts", "#ToddlerFun", "#KidsLearning", "#ChinuTV"],
        emoji: "🧸",
        learningGoal: `Introduce ${subject} through repetitive sensory exploration and cheerful cues`,
        scenes: [
          {
            sceneNumber: 1,
            voiceover: `Hello little buddy! Are you ready for a fun adventure? Today we are discovering ${subject.toLowerCase()}!`,
            visualPrompt: `Cheerful smiling preschool playroom with colorful wooden blocks, soft plush toys, sunny window, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "☀️",
            soundEffect: "Toy chime melody",
            bgColor: "from-yellow-100 to-amber-100",
          },
          {
            sceneNumber: 2,
            voiceover: `Look right here! Can you spot it? Let's say it nice and clear together!`,
            visualPrompt: `Clear centered cartoon focal illustration of ${subject.toLowerCase()} with animated sparkly eyes and a happy bounce, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "👀",
            actionCue: "Point to the screen!",
            soundEffect: "Gentle pop",
            bgColor: "from-sky-100 to-blue-200",
          },
          {
            sceneNumber: 3,
            voiceover: `That's right! You are doing so well! Let's do it one more time with a great big smile!`,
            visualPrompt: `Cute cartoon baby animal doing a happy wiggle dance surrounded by floating bubbles, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "✨",
            actionCue: "Wiggle and smile!",
            soundEffect: "Bubble pop sounds",
            bgColor: "from-purple-100 to-pink-200",
          },
          {
            sceneNumber: 4,
            voiceover: `Hooray! You did it! Give yourself a great big hug! See you on the next ChinuTV adventure, bye-bye!`,
            visualPrompt: `Friendly narrator character giving a big warm hug gesture with colorful confetti and rainbow overhead, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🎉",
            actionCue: "Big gentle self-hug!",
            soundEffect: "Joyful celebration fanfare",
            bgColor: "from-emerald-100 to-teal-100",
          },
        ].slice(0, sceneCount),
      };
    }
  }
}
