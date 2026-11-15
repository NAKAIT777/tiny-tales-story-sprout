export type ToddlerTopic =
  | "Beach & Ocean Stories"
  | "Cute Moral Tales & Kahani"
  | "Vehicles & Rescue Heroes"
  | "Animal sounds"
  | "Counting 1 to 10"
  | "Phonics"
  | "Nursery rhymes"
  | "Colors"
  | "Shapes"
  | "Dino Adventures"
  | "Fruit & Veggie Friends"
  | "Routines"
  | "Bedtime"
  | "Emotions & Manners";

export type AgeGroup = "1-2 years" | "2-3 years" | "3-5 years";
export type NarratorTone = "soft" | "cheerful" | "sing" | "bedtime";
export type VisualStyle = "3d_pixar" | "pastel_watercolor" | "vibrant_2d" | "claymation";
export type LanguageMode = "english" | "bilingual" | "hindi";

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
  language?: LanguageMode;
  scenes: ToddlerScene[];
  totalDurationSeconds: number;
  suggestedTitle: string;
  description: string;
  hashtags: string[];
  emoji: string;
  learningGoal: string;
}

export interface TrendingConcept {
  id: string;
  badge: string;
  title: string;
  topic: ToddlerTopic;
  customIdea: string;
  language: LanguageMode;
  suggestedTone: NarratorTone;
  suggestedStyle: VisualStyle;
  hookLine: string;
  whyItTrends: string;
}

export const trendingConceptsList: TrendingConcept[] = [
  {
    id: "beach_turtle",
    badge: "🔥 ChinuTV Signature",
    title: "Beach Story: Baby Turtle's First Ocean Splash 🐢",
    topic: "Beach & Ocean Stories",
    customIdea: "Baby sea turtle learns to crawl to the ocean with a friendly crab",
    language: "bilingual",
    suggestedTone: "cheerful",
    suggestedStyle: "3d_pixar",
    hookLine: "Look at the warm golden sand! What is peeking from the shell? 🐚",
    whyItTrends: "High-retention visual hook + heartwarming animal journey. Matches your reference video format!",
  },
  {
    id: "beach_sandcastle",
    badge: "🏖️ Beach Adventure",
    title: "The Beach Sandcastle Mystery 🦀 | बच्चों की प्यारी कहानी",
    topic: "Beach & Ocean Stories",
    customIdea: "Barnaby the little red crab builds a giant sparkly sandcastle",
    language: "bilingual",
    suggestedTone: "cheerful",
    suggestedStyle: "3d_pixar",
    hookLine: "Are dekho! A tiny red crab is dancing on the beach! 🦀",
    whyItTrends: "Viral bilingual keywords + interactive sand-patting action cue for toddlers.",
  },
  {
    id: "firetruck_rescue",
    badge: "🚒 #1 Toddler Favorite",
    title: "Little Red Fire Truck to the Rescue! 🚨",
    topic: "Vehicles & Rescue Heroes",
    customIdea: "Friendly baby fire engine helps a cute kitten stuck on a blooming flower branch",
    language: "english",
    suggestedTone: "cheerful",
    suggestedStyle: "3d_pixar",
    hookLine: "Wee-woo wee-woo! Here comes the smiling baby fire truck! 🚒",
    whyItTrends: "Vehicle content has the highest repeat-watch rate among 1-4 year old toddlers on YouTube Shorts.",
  },
  {
    id: "dancing_strawberries",
    badge: "🍓 Counting Viral",
    title: "5 Yummy Dancing Strawberries! 🍓 | गिनती 1 से 5",
    topic: "Counting 1 to 10",
    customIdea: "Five cheerful smiling strawberries wearing tiny green hats bounce to the beat",
    language: "bilingual",
    suggestedTone: "sing",
    suggestedStyle: "vibrant_2d",
    hookLine: "One, two, three! Bouncing red strawberries! Can you count with me? 🍓",
    whyItTrends: "Musical cadence + bright fruit animations trigger instant toddler engagement.",
  },
  {
    id: "baby_dino_eggs",
    badge: "🦕 Mystery Reveal",
    title: "The Colorful Dinosaur Egg Surprise! 🥚🦕",
    topic: "Dino Adventures",
    customIdea: "A glowing polka-dot dinosaur egg wobbles and hatches a sweet baby green dino",
    language: "english",
    suggestedTone: "cheerful",
    suggestedStyle: "3d_pixar",
    hookLine: "Tap tap tap! What is inside the giant rainbow egg? 🥚✨",
    whyItTrends: "'Mystery Egg Hatch' is one of the highest CTR thumbnail formats on YouTube Kids.",
  },
  {
    id: "jungle_elephant_splash",
    badge: "🐘 Heartwarming Kahani",
    title: "Baby Elephant's Big Water Splash 🐘 | नन्हे हाथी की कहानी",
    topic: "Cute Moral Tales & Kahani",
    customIdea: "Little Appu elephant learns to blow funny water bubbles with his trunk",
    language: "bilingual",
    suggestedTone: "cheerful",
    suggestedStyle: "3d_pixar",
    hookLine: "Chhotu elephant Appu wants to make a big fountain! Splish splash! 💦",
    whyItTrends: "Cultural familiarity + cute animal physical comedy toddlers love to imitate.",
  },
  {
    id: "bedtime_golden_moon",
    badge: "🌙 Bedtime Lullaby",
    title: "Goodnight Little Stars & Baby Bunny 🌙 | मीठी लोरी",
    topic: "Bedtime",
    customIdea: "Soothing sleepy journey through dream clouds with a fluffy white bunny",
    language: "bilingual",
    suggestedTone: "bedtime",
    suggestedStyle: "pastel_watercolor",
    hookLine: "Shh... The silver moon is smiling. Time to close little eyes... 🌙✨",
    whyItTrends: "Parents search for soothing bedtime shorts before sleep routines.",
  },
];

export const toddlerTopicList: { topic: ToddlerTopic; emoji: string; description: string; sampleIdeas: string[] }[] = [
  {
    topic: "Beach & Ocean Stories",
    emoji: "🏖️",
    description: "Cute stories on the beach, sea turtles, dancing crabs, and gentle waves",
    sampleIdeas: [
      "Beach Story: Baby turtle finds the ocean",
      "Little crab builds a giant sandcastle",
      "Finding shiny rainbow seashells in the sand",
      "Friendly playful dolphin leaps over waves",
    ],
  },
  {
    topic: "Cute Moral Tales & Kahani",
    emoji: "📖",
    description: "Heartwarming short stories about kindness, sharing, and friendship",
    sampleIdeas: [
      "The little elephant who shared his mango",
      "Two bunny friends and the lost carrot",
      "Little bear's first day in the forest school",
      "The smiling sun helps a sleepy flower wake up",
    ],
  },
  {
    topic: "Vehicles & Rescue Heroes",
    emoji: "🚒",
    description: "Smiling fire trucks, diggers, trains, airplanes, and rescue missions",
    sampleIdeas: [
      "Little red fire truck puts out a spark",
      "Happy excavator digs a sand pit",
      "Choo-choo train carrying colorful fruits",
      "Baby police car helps a lost puppy",
    ],
  },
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
    topic: "Dino Adventures",
    emoji: "🦕",
    description: "Adorable smiling baby dinosaurs playing and exploring nature",
    sampleIdeas: [
      "Baby T-Rex learns to give gentle high-fives",
      "Rainbow dinosaur hatches from magic egg",
      "Triceratops munching crunchy green leaves",
      "Baby Brontosaurus slides down a green hill",
    ],
  },
  {
    topic: "Fruit & Veggie Friends",
    emoji: "🍓",
    description: "Dancing fruits, laughing carrots, and healthy eating cheer",
    sampleIdeas: [
      "Five sweet dancing strawberries",
      "Big smiling watermelon party",
      "Crunchy orange carrot peek-a-boo",
      "Dancing banana does a silly wiggle",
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
  language?: LanguageMode;
  sceneCount?: number;
}): ToddlerScript {
  const topic = options.topic;
  const idea = options.customIdea?.trim() || "";
  const ageGroup = options.ageGroup || "2-3 years";
  const tone = options.tone || "cheerful";
  const visualStyle = options.visualStyle || "3d_pixar";
  const language = options.language || "bilingual";
  const sceneCount = options.sceneCount || 4;

  const styleConfig = visualStyleOptions.find((v) => v.id === visualStyle) ?? visualStyleOptions[0]!;
  const styleSuffix = styleConfig.promptSuffix;

  // Curated templates tailored per topic
  switch (topic) {
    case "Beach & Ocean Stories": {
      const subject = idea || "Baby Sea Turtle's Beach Adventure";
      const isBilingual = language === "bilingual";
      const isHindi = language === "hindi";

      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: isHindi
          ? `समुद्र तट की प्यारी कहानी · ${subject}`
          : isBilingual
          ? `Beach Story! 🏖️ ${subject} · बच्चों के लिए कहानी`
          : `${subject} · Beach Story For Kids`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: isHindi
          ? `समुद्र तट की प्यारी कहानी! 🏖️ बच्चों के लिए कहानी | ChinuTV #Shorts`
          : isBilingual
          ? `Beach Story For Kids! 🏖️ | बच्चों के लिए कहानी | Cute Story For Kids & Toddlers | ChinuTV #Shorts`
          : `Beach Story For Kids! 🏖️ Cute Story For Toddlers | ChinuTV #Shorts`,
        description: `Join ChinuTV for a sunny beach adventure! Watch our cute little beach friend explore the warm sand and gentle waves. Perfect for toddlers and babies! #kids #cute #explore #BeachStory #ToddlerTales #ChinuTV #BachonKiKahani #Preschool`,
        hashtags: ["#Shorts", "#kids", "#cute", "#explore", "#BeachStory", "#ChinuTV", "#ToddlerTales"],
        emoji: "🏖️",
        learningGoal: "Sensory curiosity, ocean life appreciation, empathy and kindness",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: isHindi
              ? "अरे देखो! सुनहरी-सुनहरी गर्म रेत! इस सुंदर सीप के पीछे कौन छिपा है? झाँको तो जरा!"
              : isBilingual
              ? "Look down at the warm golden sand! अरे देखो! Who is peeking from behind the shiny seashell? Peek-a-boo!"
              : "Look down at the warm golden sand! Who is peeking from behind the shiny seashell? Peek-a-boo!",
            visualPrompt: `Cute smiling baby sea turtle with sparkling large doe eyes peeking out from behind a giant iridescent pink seashell on a sun-drenched tropical beach, gentle turquoise ocean in background, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🐚",
            soundEffect: "Gentle ocean wave whoosh & sparkling chime",
            bgColor: "from-amber-100 to-sky-200",
          },
          {
            sceneNumber: 2,
            voiceover: isHindi
              ? "यह तो नन्हा कछुआ टॉमी है! उसके नन्हे-नन्हे पैर देखो! धीरे-धीरे समुद्र की ओर चल रहा है!"
              : isBilingual
              ? "It's Tommy the baby sea turtle! कितना प्यारा है! Look at his tiny flippers crawling towards the blue ocean!"
              : "It's Tommy the baby sea turtle! Look at his tiny green flippers crawling towards the shiny blue water!",
            visualPrompt: `Close-up of adorable baby green turtle crawling on smooth sand, tiny footprint trail behind him, sunbeams dancing on his shell, friendly smiling face, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🐢",
            actionCue: "Crawl your fingers like tiny flippers!",
            soundEffect: "Cute baby giggles & soft sand footsteps",
            bgColor: "from-yellow-100 to-emerald-100",
          },
          {
            sceneNumber: 3,
            voiceover: isHindi
              ? "छपाक! पहली ठंडी लहर आई! नन्हे कछुए ने खुशी से तैरना शुरू कर दिया! सब ताली बजाओ!"
              : isBilingual
              ? "Splish splash! The cool blue wave says hello! देखो, टॉमी तैरने लगा! Clap your hands for baby turtle!"
              : "Splish splash! The cool blue wave tickles his toes! Look, he is swimming like a champ! Clap your little hands!",
            visualPrompt: `Crystal clear shallow blue ocean water gently splashing over the happy swimming baby turtle, colorful cartoon starfish and baby clownfish smiling alongside him, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🌊",
            actionCue: "Make swimming waves with your arms!",
            soundEffect: "Friendly water splash & cheerful xylophone",
            bgColor: "from-cyan-100 to-blue-200",
          },
          {
            sceneNumber: 4,
            voiceover: isHindi
              ? "वाह! नन्हा कछुआ अपने नए घर में बहुत खुश है! टाटा बोलो, फिर मिलेंगे ChinuTV पर! बाय-बाय!"
              : isBilingual
              ? "Hooray! Tommy made it home to the big blue ocean! Wave bye-bye to Tommy! ChinuTV को सब्सक्राइब जरूर करें! Bye-bye!"
              : "Hooray! Tommy is so happy in the big blue sea! Wave bye-bye little friend! See you on the next ChinuTV adventure!",
            visualPrompt: `Wide joyful view of the happy baby turtle poking head out of turquoise water, waving flipper, golden sunset in sky with rainbow, joyful floating bubbles, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "👋",
            actionCue: "Wave both hands bye-bye!",
            soundEffect: "Tada fan-fare & warm lullaby chime",
            bgColor: "from-sky-200 to-orange-100",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Cute Moral Tales & Kahani": {
      const subject = idea || "Little Elephant's Sweet Mango";
      const isBilingual = language === "bilingual";
      const isHindi = language === "hindi";

      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: isHindi
          ? `प्यारी कहानी · ${subject}`
          : isBilingual
          ? `Cute Story! 🐘 ${subject} | बच्चों की कहानी`
          : `${subject} · Cute Moral Story For Kids`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: isBilingual
          ? `Little Elephant's Sweet Story! 🐘 | बच्चों के लिए सुंदर कहानी | ChinuTV Kids Moral Story #Shorts`
          : `Cute Animal Story For Kids! 🐘 | बच्चों की कहानी | ChinuTV #Shorts`,
        description: `A sweet and gentle moral story for toddlers about sharing, kindness, and big smiles! Join ChinuTV for wholesome preschool entertainment. #Shorts #KidsStory #MoralStories #ChinuTV #BachonKiKahani #ToddlerTales`,
        hashtags: ["#Shorts", "#KidsStory", "#BachonKiKahani", "#ChinuTV", "#CuteStory", "#ToddlerMoral"],
        emoji: "📖",
        learningGoal: "Sharing with friends, empathy, emotional intelligence",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: isHindi
              ? "हरे-भरे जंगल में रहता था एक नन्हा प्यारा हाथी अप्पू! अप्पू को मीठे-मीठे पीले आम बहुत पसंद थे!"
              : isBilingual
              ? "Deep in the green jungle lived little baby elephant Appu! अप्पू को yummy sweet mangoes बहुत पसंद थे!"
              : "Deep in the lush green jungle lived friendly baby elephant Appu! Appu loved sweet, juicy yellow mangoes!",
            visualPrompt: `Adorable chubby baby elephant wearing a yellow flower necklace holding a giant golden ripe mango with his trunk, bright sunny jungle with blooming flowers, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🐘",
            soundEffect: "Gentle jungle bird song & elephant cheerful squeak",
            bgColor: "from-emerald-100 to-lime-200",
          },
          {
            sceneNumber: 2,
            voiceover: isHindi
              ? "तभी पेड़ पर एक उदास छोटा बंदर बैठा दिखा! बंदर को बहुत भूख लगी थी! अप्पू ने क्या किया?"
              : isBilingual
              ? "Up in the tree, a tiny baby monkey was hungry and sad! अरे रे, बंदर भूखा था! What should Appu do?"
              : "Up in the tall mango tree, a little baby monkey was looking sad and hungry! What will friendly Appu do?",
            visualPrompt: `Tiny fuzzy baby monkey with big teary eyes sitting on a branch looking down, baby elephant Appu looking up with a thoughtful kind expression, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🐒",
            actionCue: "Make a thinking face!",
            soundEffect: "Curious marimba wobble",
            bgColor: "from-amber-100 to-yellow-200",
          },
          {
            sceneNumber: 3,
            voiceover: isHindi
              ? "अप्पू ने अपनी सूंड से आम आधा तोड़ा और बंदर को दे दिया! शेयरिंग इज केयरिंग! दोनों दोस्त बन गए!"
              : isBilingual
              ? "Appu shared half the sweet mango! Sharing is caring! बाँटना अच्छी आदत है! Both friends smiled big!"
              : "Appu gently shared half of his juicy mango! Sharing is caring! Both little friends gave each other a giant smile!",
            visualPrompt: `Baby elephant and tiny baby monkey sitting side by side happily munching juicy mango slices, golden mango juice dripping, sparkles of friendship floating around them, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🥭",
            actionCue: "Give someone nearby a sweet hug!",
            soundEffect: "Crunchy munch munch & happy laughter",
            bgColor: "from-orange-100 to-amber-200",
          },
          {
            sceneNumber: 4,
            voiceover: isHindi
              ? "दोस्तों के साथ बाँटकर खाने में कितनी खुशी मिलती है! शाबाश बच्चों! मिलते हैं अगली कहानी में, बाय-बाय!"
              : isBilingual
              ? "Sharing brings the biggest smiles! बहुत बढ़िया! Subscribe to ChinuTV for more sweet stories! Bye-bye!"
              : "Sharing makes our hearts feel warm and happy! High-five for being so kind! See you on the next ChinuTV adventure!",
            visualPrompt: `Baby elephant and baby monkey hugging warmly under a colorful jungle rainbow, dancing butterflies, warm golden glow, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "💖",
            actionCue: "Clap your hands for friendship!",
            soundEffect: "Heartwarming flute melody & cheerful chimes",
            bgColor: "from-pink-100 to-purple-100",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Vehicles & Rescue Heroes": {
      const subject = idea || "Little Red Fire Truck";
      const isBilingual = language === "bilingual";

      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `${subject} · Rescue Adventure!`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: isBilingual
          ? `Little Red Fire Truck to the Rescue! 🚒 | गाड़ियों की मजेदार कहानी | ChinuTV #Shorts`
          : `Little Red Fire Truck To The Rescue! 🚒 | Kids Vehicle Story #Shorts`,
        description: `Wee-woo! The little red fire truck is on a cheerful rescue mission! Fast, bright, and delightful vehicle adventure for toddlers and preschoolers. #Shorts #FireTruck #KidsVehicles #ChinuTV #ToddlerVideos`,
        hashtags: ["#Shorts", "#FireTruck", "#KidsVehicles", "#ChinuTV", "#ToddlerFun", "#RescueHeroes"],
        emoji: "🚒",
        learningGoal: "Vehicle recognition, problem solving, helping others",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: isBilingual
              ? "Wee-woo wee-woo! Here comes Finn the little red fire truck! लाल फायर ट्रक कितनी तेजी से दौड़ रहा है!"
              : "Wee-woo wee-woo! Look who is speeding out of the fire station! It's Finn the little red fire truck!",
            visualPrompt: `Vibrant shiny cartoon red fire engine with smiling headlights and friendly face zooming down a clean colorful toy city street, spinning blue lights, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🚒",
            soundEffect: "Playful cartoon siren wee-woo & engine vroom",
            bgColor: "from-red-100 to-amber-200",
          },
          {
            sceneNumber: 2,
            voiceover: isBilingual
              ? "Oh look! A fluffy white kitten is stuck up on the tree branch! म्याऊँ-म्याऊँ! Finn is here to help!"
              : "Oh no! A fluffy little white kitten is stuck up on the blossom tree! Meow-meow! Don't worry, Finn is here!",
            visualPrompt: `Cute frightened baby kitten on a green tree branch with pink cherry blossoms, looking down, little fire truck stopping below with ladder preparing to rise, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🐱",
            actionCue: "Say Meow-Meow together!",
            soundEffect: "Gentle meow & mechanical ladder click-clack",
            bgColor: "from-sky-100 to-emerald-100",
          },
          {
            sceneNumber: 3,
            voiceover: isBilingual
              ? "Up goes the ladder! Up, up, up! Finn reaches gently and scoops the kitten safely down! Hooray!"
              : "Up goes the yellow ladder! Up, up, up! Safe and sound into Finn's warm cab! What a brave little hero!",
            visualPrompt: `Yellow rescue ladder extended up into tree, fire truck smiling wide as fluffy kitten slides safely onto a soft red pillow on the hood, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🌟",
            actionCue: "Reach your hands high up in the air!",
            soundEffect: "Tada chime & kitten purring happily",
            bgColor: "from-yellow-100 to-orange-100",
          },
          {
            sceneNumber: 4,
            voiceover: isBilingual
              ? "Good job Finn! You are our favorite rescue hero! Honk your horn! Beep beep! Bye-bye friends!"
              : "Great job Finn! Honk your horn for the rescue team! Beep beep! See you on the next ChinuTV adventure, bye-bye!",
            visualPrompt: `Little fire truck with kitten sitting on roof wearing tiny yellow helmet, confetti floating around them, sunny blue sky, waving goodbye, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🎉",
            actionCue: "Press your nose like a horn: Beep beep!",
            soundEffect: "Cheerful horn honk beep-beep & upbeat brass melody",
            bgColor: "from-emerald-100 to-cyan-200",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Animal sounds": {
      const subject = idea || "Friendly Farm Animals";
      const isBilingual = language === "bilingual";

      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `${subject} · What Does It Say?`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: isBilingual
          ? `What Does The Animal Say? 🐮 जानवरों की आवाजें | Animal Sounds for Toddlers #Shorts`
          : `What Does The Animal Say? 🐮 Animal Sounds for Toddlers #Shorts`,
        description: `Join ChinuTV for a fun animal sound game! Can your toddler guess the animal sounds? Sing and learn together! #Shorts #AnimalSounds #ToddlerFun #ChinuTV`,
        hashtags: ["#Shorts", "#AnimalSounds", "#ToddlerLearning", "#ChinuTV", "#PreschoolFun"],
        emoji: "🐮",
        learningGoal: "Auditory discrimination, vocabulary building, animal recognition",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: isBilingual
              ? "Look at the big green meadow! अरे देखो, लाल खलिहान के पीछे कौन छिपा है? Peek-a-boo!"
              : "Look at the big green meadow! Who is hiding behind the red barn? Peek-a-boo!",
            visualPrompt: `Smiling friendly cartoon baby cow peeking out from behind a classic red barn, sunny rolling hills, puffy clouds, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🌾",
            soundEffect: "Giggle & soft rustle",
            bgColor: "from-amber-200 to-emerald-200",
          },
          {
            sceneNumber: 2,
            voiceover: isBilingual
              ? "It's a happy cow! Big black and white spots! गाय कैसे बोलती है? MOO-MOO!"
              : "It's a happy cow! Big black and white spots! What does the cow say? MOO-MOO!",
            visualPrompt: `Close-up of a delightful baby calf chewing a golden flower, smiling big, sparkling eyes, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🐮",
            actionCue: "Say Moo together!",
            soundEffect: "Mooo Mooo sound effect",
            bgColor: "from-sky-200 to-indigo-100",
          },
          {
            sceneNumber: 3,
            voiceover: isBilingual
              ? "Listen! Quack quack quack! यहाँ आईं तीन नन्हीं बत्तखें! Splashing in the water!"
              : "Listen! Quack quack quack! Here come three yellow baby ducklings splashing in the water!",
            visualPrompt: `Three bright fluffy yellow ducklings paddling in a crystalline blue pond with floating pink water lilies, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🦆",
            actionCue: "Flap wings like ducklings",
            soundEffect: "Water splash & quack quack",
            bgColor: "from-cyan-100 to-blue-200",
          },
          {
            sceneNumber: 4,
            voiceover: isBilingual
              ? "Yay! You named all the animals! ताली बजाओ! See you next time on ChinuTV, bye-bye!"
              : "Yay! You named all the animals! Clap your little hands! See you next time on ChinuTV, bye-bye!",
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
      const isBilingual = language === "bilingual";

      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `Counting 1 to 5 with ${subject}`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: isBilingual
          ? `Count 1 to 5! 🍎 गिनती सीखें | Easy Counting Song for Toddlers #Shorts`
          : `Count 1 to 5! 🍎 Easy Counting Song for Toddlers #Shorts`,
        description: `Learn numbers 1 to 5 with ChinuTV! Fun bouncing visuals and cheerful counting for babies and toddlers. #Shorts #CountingForKids #Numbers`,
        hashtags: ["#Shorts", "#Numbers1to10", "#ToddlerCounting", "#ChinuTV"],
        emoji: "🍎",
        learningGoal: "Number recognition 1-5, one-to-one correspondence",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: isBilingual
              ? "Hello little friend! Look up in the big green tree! चलो मीठे-मीठे लाल सेब गिनते हैं!"
              : "Hello little friend! Look up in the big green tree! Let's count the sweet red apples!",
            visualPrompt: `Huge whimsical cartoon apple tree with smiling face, emerald leaves, soft sunbeams filtering through, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🌳",
            soundEffect: "Sparkling chime sound",
            bgColor: "from-emerald-100 to-lime-200",
          },
          {
            sceneNumber: 2,
            voiceover: isBilingual
              ? "One! Two! एक, दो! Two big shiny apples bouncing: Boing, boing!"
              : "One! Two! Two big shiny apples bouncing: Boing, boing!",
            visualPrompt: `Two bright red cartoon apples with cute eyes and leaf hats bouncing joyfully on soft green grass, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🍎",
            actionCue: "Hold up 2 fingers",
            soundEffect: "Boing boing bounce sound",
            bgColor: "from-red-100 to-amber-100",
          },
          {
            sceneNumber: 3,
            voiceover: isBilingual
              ? "Three, four, and FIVE! तीन, चार, और पाँच! Can you count with me? 1, 2, 3, 4, 5!"
              : "Three, four, and FIVE! Five little apples smiling right at you! Can you count with me? 1, 2, 3, 4, 5!",
            visualPrompt: `Five colorful smiling apples in a row numbered 1, 2, 3, 4, 5 with glowing golden numbers floating above them, ${styleSuffix}`,
            suggestedDurationSeconds: 9,
            emoji: "🔢",
            actionCue: "High-five the screen!",
            soundEffect: "Ascending marimba notes",
            bgColor: "from-yellow-100 to-orange-100",
          },
          {
            sceneNumber: 4,
            voiceover: isBilingual
              ? "High five! तुम तो काउंटिंग सुपरस्टार हो! High five the screen! Yay!"
              : "High five! You are a counting superstar! High five the screen! Yay!",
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
        title: `Phonics Adventure · ${subject}`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `Letter B Phonics Song! 🅱️ Ball, Bear, Banana! #Shorts`,
        description: `Learn the sound of letter B with ChinuTV! Ba-ba-ba bouncing ball and sweet baby bear. #Shorts #PhonicsForKids #ABC`,
        hashtags: ["#Shorts", "#Phonics", "#ABCLearning", "#ChinuTV"],
        emoji: "🅱️",
        learningGoal: "Phonemic awareness: letter B sound /b/, initial word sounds",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: "Here comes the big blue letter B! It loves to bounce: Boing, boing, boing!",
            visualPrompt: `Vibrant round 3D cartoon letter B with sneakers and smiling face bouncing on a rainbow trampoline, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🅱️",
            soundEffect: "Springy boing sound",
            bgColor: "from-blue-100 to-indigo-100",
          },
          {
            sceneNumber: 2,
            voiceover: "Letter B says: Buh! Buh! Buh! Can you make the sound? Buh!",
            visualPrompt: `Close-up of Letter B blowing sparkling bubbles that spell the sound B-U-H in floating pink letters, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🫧",
            actionCue: "Say Buh buh buh!",
            soundEffect: "Gentle bubble pop",
            bgColor: "from-cyan-100 to-sky-200",
          },
          {
            sceneNumber: 3,
            voiceover: "B is for BALL! B is for BEAR! And B is for BANANA! Ba-ba-banana!",
            visualPrompt: `A smiling baby teddy bear juggling a colorful striped ball while peeling a cheerful yellow banana, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🐻",
            actionCue: "Pretend to peel a banana!",
            soundEffect: "Silly slide whistle",
            bgColor: "from-yellow-100 to-amber-100",
          },
          {
            sceneNumber: 4,
            voiceover: "Brilliant! You learned the letter B! Blow a big kiss to letter B, bye-bye!",
            visualPrompt: `Letter B waving goodbye alongside happy baby bear, flying confetti and sparkling stars, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "✨",
            actionCue: "Blow a big kiss!",
            soundEffect: "Magical chime sparkle",
            bgColor: "from-purple-100 to-pink-100",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Nursery rhymes": {
      const subject = idea || "Twinkle Twinkle Little Star";
      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `${subject} · Modern Remix`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `Twinkle Twinkle Little Star ⭐ Cute Lullaby Remix #Shorts`,
        description: `Soothing visual lullaby for toddlers with ChinuTV. Twinkle twinkle little star, how I wonder what you are! #Shorts #NurseryRhymes #Lullaby`,
        hashtags: ["#Shorts", "#TwinkleTwinkle", "#NurseryRhymes", "#ChinuTV"],
        emoji: "⭐",
        learningGoal: "Rhythmic cadence, visual tracking, calming relaxation",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: "Twinkle, twinkle, little star! High above the world you are!",
            visualPrompt: `A glowing golden star with soft smiling face and gentle rosy cheeks resting on a pastel purple cloud, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "⭐",
            soundEffect: "Music box chime twinkle",
            bgColor: "from-indigo-200 to-purple-300",
          },
          {
            sceneNumber: 2,
            voiceover: "Up above the world so high, like a diamond in the sky!",
            visualPrompt: `Golden star twinkling gently as little baby animals sleep peacefully below on soft green rolling hills, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "💎",
            soundEffect: "Soft harp glissando",
            bgColor: "from-purple-200 to-blue-300",
          },
          {
            sceneNumber: 3,
            voiceover: "When the blazing sun is gone, you shine your sweet light all night long!",
            visualPrompt: `Warm golden moonlight casting a peaceful soothing glow over cute cozy animal bedrooms, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🌙",
            actionCue: "Gently sway side to side",
            soundEffect: "Lullaby melody",
            bgColor: "from-blue-200 to-slate-300",
          },
          {
            sceneNumber: 4,
            voiceover: "Sweet dreams little star. Close your sleepy eyes. Goodnight, sleep tight!",
            visualPrompt: `The little golden star pulling a fluffy cloud blanket up to its chin, closing smiling eyes, twinkling softly, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "💤",
            actionCue: "Rest your head on hands like a pillow",
            soundEffect: "Soft music box fade out",
            bgColor: "from-indigo-300 to-purple-400",
          },
        ].slice(0, sceneCount),
      };
    }

    case "Colors": {
      const subject = idea || "Rainbow Adventure";
      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `Colors Adventure with ${subject}`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: `What Color Is It? 🌈 Learn Colors for Toddlers #Shorts`,
        description: `Red, yellow, blue, green! Spot beautiful colors with ChinuTV in this cheerful visual toddler short. #Shorts #ColorsForKids #LearningColors`,
        hashtags: ["#Shorts", "#ColorsForKids", "#ToddlerLearning", "#ChinuTV"],
        emoji: "🌈",
        learningGoal: "Color recognition: Red, Yellow, Blue, Green",
        scenes: [
          {
            sceneNumber: 1,
            voiceover: "Can you see the colors all around us? Let's go on a rainbow hunt!",
            visualPrompt: `Vibrant magical rainbow arcing over a whimsical candy-colored valley with smiling flowers and trees, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "🌈",
            soundEffect: "Magical sparkle chime",
            bgColor: "from-pink-100 to-yellow-100",
          },
          {
            sceneNumber: 2,
            voiceover: "RED! Like a sweet juicy strawberry! Say it with me: RED!",
            visualPrompt: `Giant glossy red cartoon strawberry with cute eyes sitting next to a tiny shiny red ladybug, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "🍓",
            actionCue: "Touch something red near you!",
            soundEffect: "Pop sound & happy giggle",
            bgColor: "from-red-100 to-rose-200",
          },
          {
            sceneNumber: 3,
            voiceover: "YELLOW! Like the warm smiling sun shining down on your nose!",
            visualPrompt: `Super friendly smiling cartoon sun wearing cool sunglasses with baby birds singing on yellow sunflower petals, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "☀️",
            actionCue: "Make a big round sun with arms!",
            soundEffect: "Warm brass trumpet fanfare",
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
      const isBilingual = language === "bilingual";

      return {
        id: "script_" + Math.random().toString(36).substring(2, 9),
        title: `${subject} · Fun Learning Short!`,
        topic,
        ageGroup,
        tone,
        visualStyle,
        language,
        totalDurationSeconds: sceneCount * 8,
        suggestedTitle: isBilingual
          ? `${subject} for Toddlers! 🧸 बच्चों के लिए मजेदार वीडियो | ChinuTV #Shorts`
          : `${subject} for Toddlers! 🧸 Fun Learning #Shorts`,
        description: `Let's explore ${subject.toLowerCase()} together with ChinuTV! Cute visuals, easy words, and smiling adventures. #Shorts #ToddlerFun #ChinuTV`,
        hashtags: ["#Shorts", "#ToddlerFun", "#KidsLearning", "#ChinuTV"],
        emoji: "🧸",
        learningGoal: `Introduce ${subject} through repetitive sensory exploration and cheerful cues`,
        scenes: [
          {
            sceneNumber: 1,
            voiceover: isBilingual
              ? `Hello little buddy! Are you ready for a fun adventure? आज हम देखेंगे ${subject.toLowerCase()}!`
              : `Hello little buddy! Are you ready for a fun adventure? Today we are discovering ${subject.toLowerCase()}!`,
            visualPrompt: `Cheerful smiling preschool playroom with colorful wooden blocks, soft plush toys, sunny window, ${styleSuffix}`,
            suggestedDurationSeconds: 7,
            emoji: "☀️",
            soundEffect: "Toy chime melody",
            bgColor: "from-yellow-100 to-amber-100",
          },
          {
            sceneNumber: 2,
            voiceover: isBilingual
              ? `Look right here! Can you spot it? ध्यान से देखो! Let's say it nice and clear together!`
              : `Look right here! Can you spot it? Let's say it nice and clear together!`,
            visualPrompt: `Clear centered cartoon focal illustration of ${subject.toLowerCase()} with animated sparkly eyes and a happy bounce, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "👀",
            actionCue: "Point to the screen!",
            soundEffect: "Gentle pop",
            bgColor: "from-sky-100 to-blue-200",
          },
          {
            sceneNumber: 3,
            voiceover: isBilingual
              ? `That's right! शाबाश! You are doing so well! Let's do it one more time with a great big smile!`
              : `That's right! You are doing so well! Let's do it one more time with a great big smile!`,
            visualPrompt: `Cute cartoon baby animal doing a happy wiggle dance surrounded by floating bubbles, ${styleSuffix}`,
            suggestedDurationSeconds: 8,
            emoji: "✨",
            actionCue: "Wiggle and smile!",
            soundEffect: "Bubble pop sounds",
            bgColor: "from-purple-100 to-pink-200",
          },
          {
            sceneNumber: 4,
            voiceover: isBilingual
              ? `Hooray! बहुत बढ़िया! Give yourself a great big hug! See you on the next ChinuTV adventure, bye-bye!`
              : `Hooray! You did it! Give yourself a great big hug! See you on the next ChinuTV adventure, bye-bye!`,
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
