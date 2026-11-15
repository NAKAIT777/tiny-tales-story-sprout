import React from "react";
import type { ToddlerScene, ToddlerTopic } from "@/lib/toddler-ai";

interface ToddlerVideoStageProps {
  scene: ToddlerScene;
  topic: ToddlerTopic;
  title: string;
  isPlaying: boolean;
  activeWord?: string;
  captionsEnabled: boolean;
  captionStyle: "yellow" | "sky" | "rainbow" | "white";
}

export function ToddlerVideoStage({
  scene,
  topic,
  title,
  isPlaying,
  activeWord,
  captionsEnabled,
  captionStyle,
}: ToddlerVideoStageProps) {
  const isBeach = topic === "Beach & Ocean Stories" || title.toLowerCase().includes("beach") || title.toLowerCase().includes("turtle");
  const isVehicle = topic === "Vehicles & Rescue Heroes" || title.toLowerCase().includes("truck") || title.toLowerCase().includes("car");
  const isJungle = topic === "Cute Moral Tales & Kahani" || topic === "Animal sounds" || title.toLowerCase().includes("elephant") || title.toLowerCase().includes("animal");
  const isDino = topic === "Dino Adventures" || title.toLowerCase().includes("dino") || title.toLowerCase().includes("egg");
  const isFruit = topic === "Fruit & Veggie Friends" || topic === "Counting 1 to 10" || title.toLowerCase().includes("strawberr") || title.toLowerCase().includes("apple");
  const isBedtime = topic === "Bedtime" || topic === "Nursery rhymes" || title.toLowerCase().includes("star") || title.toLowerCase().includes("moon");

  return (
    <div className="relative h-full w-full overflow-hidden select-none">
      {/* 1. Dynamic Parallax Background Stage */}
      {isBeach && <BeachBackground isPlaying={isPlaying} />}
      {isVehicle && <VehicleBackground isPlaying={isPlaying} />}
      {isJungle && <JungleBackground isPlaying={isPlaying} />}
      {isDino && <DinoBackground isPlaying={isPlaying} />}
      {isFruit && <FruitBackground isPlaying={isPlaying} />}
      {isBedtime && <BedtimeBackground isPlaying={isPlaying} />}
      {!isBeach && !isVehicle && !isJungle && !isDino && !isFruit && !isBedtime && (
        <DefaultPlayroomBackground isPlaying={isPlaying} />
      )}

      {/* 2. Channel Watermark & Badge */}
      <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
        <div className="flex items-center gap-2 rounded-full bg-black/45 px-3 py-1 text-white shadow-lg backdrop-blur-md border border-white/20">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-xs shadow-inner">
            🧸
          </span>
          <span className="text-xs font-bold tracking-wide">ChinuTV</span>
        </div>
        <span className="rounded-full bg-red-600/90 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shadow-md">
          #Shorts
        </span>
      </div>

      {/* 3. Central Character Action Theater */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4">
        {/* Animated Character Stage based on theme */}
        <div className="relative flex flex-col items-center">
          {isBeach && <BeachCharacters sceneNumber={scene.sceneNumber} isPlaying={isPlaying} />}
          {isVehicle && <VehicleCharacters sceneNumber={scene.sceneNumber} isPlaying={isPlaying} />}
          {isJungle && <JungleCharacters sceneNumber={scene.sceneNumber} isPlaying={isPlaying} />}
          {isDino && <DinoCharacters sceneNumber={scene.sceneNumber} isPlaying={isPlaying} />}
          {isFruit && <FruitCharacters sceneNumber={scene.sceneNumber} isPlaying={isPlaying} />}
          {isBedtime && <BedtimeCharacters sceneNumber={scene.sceneNumber} isPlaying={isPlaying} />}
          {!isBeach && !isVehicle && !isJungle && !isDino && !isFruit && !isBedtime && (
            <GenericPlayroomCharacter emoji={scene.emoji} isPlaying={isPlaying} />
          )}

          {/* Interactive Toddler Action Callout */}
          {scene.actionCue && (
            <div
              className={`mt-6 rounded-2xl bg-amber-400/95 px-4 py-1.5 text-xs font-black text-amber-950 shadow-xl border-2 border-white backdrop-blur-sm transition-all duration-300 ${
                isPlaying ? "scale-105 animate-bounce" : ""
              }`}
            >
              👉 {scene.actionCue}
            </div>
          )}
        </div>
      </div>

      {/* 4. Shorts Engagement UI Overlays (Like, Comment, Share) */}
      <div className="absolute right-3 bottom-28 z-20 flex flex-col items-center gap-3.5 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
        <div className="flex flex-col items-center group cursor-pointer">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-black/40 backdrop-blur-md text-base transition-transform group-hover:scale-110">
            ❤️
          </span>
          <span className="text-[10px] font-bold">24K</span>
        </div>
        <div className="flex flex-col items-center group cursor-pointer">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-black/40 backdrop-blur-md text-base transition-transform group-hover:scale-110">
            💬
          </span>
          <span className="text-[10px] font-bold">480</span>
        </div>
        <div className="flex flex-col items-center group cursor-pointer">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-black/40 backdrop-blur-md text-base transition-transform group-hover:scale-110">
            🔗
          </span>
          <span className="text-[10px] font-bold">Share</span>
        </div>
      </div>

      {/* 5. Animated Kinetic Karaoke Subtitles Box */}
      {captionsEnabled && (
        <div className="absolute bottom-12 inset-x-3 z-20 rounded-2xl bg-black/80 p-3.5 text-center shadow-2xl backdrop-blur-md border border-white/20">
          <p
            className={`font-display text-sm sm:text-base font-extrabold leading-tight tracking-wide ${
              captionStyle === "yellow"
                ? "text-amber-300 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]"
                : captionStyle === "sky"
                ? "text-sky-300 drop-shadow-[0_2px_3px_rgba(0,0,0,0.9)]"
                : captionStyle === "rainbow"
                ? "bg-gradient-to-r from-pink-400 via-amber-300 to-emerald-300 bg-clip-text text-transparent"
                : "text-white"
            }`}
          >
            {scene.voiceover}
          </p>

          {/* Active Spoken Word Pulsing Highlight */}
          {isPlaying && activeWord && (
            <div className="mt-1 flex items-center justify-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-amber-400 animate-ping" />
              <span className="text-[11px] font-black text-amber-200 tracking-wider font-mono">
                🗣️ "{activeWord}"
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// BEACH & OCEAN THEME (Matches User's Reference Video!)
// -------------------------------------------------------------
function BeachBackground({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-sky-300 via-cyan-200 to-amber-100">
      {/* Golden Sun */}
      <div className={`absolute top-6 right-6 h-20 w-20 rounded-full bg-amber-300 shadow-[0_0_50px_rgba(251,191,36,0.8)] ${isPlaying ? "animate-pulse" : ""}`}>
        <div className="absolute inset-0 m-auto h-16 w-16 rounded-full bg-yellow-400" />
      </div>

      {/* Animated Clouds */}
      <div className={`absolute top-12 left-4 h-6 w-16 rounded-full bg-white/70 blur-[1px] ${isPlaying ? "animate-bounce" : ""}`} />
      <div className="absolute top-20 right-24 h-5 w-12 rounded-full bg-white/60 blur-[1px]" />

      {/* Flying Seagulls */}
      <div className="absolute top-16 left-1/3 text-lg opacity-75">🕊️</div>

      {/* Animated Ocean Waves Layer */}
      <div className="absolute inset-x-0 bottom-36 h-28 overflow-hidden">
        <svg
          viewBox="0 0 500 150"
          preserveAspectRatio="none"
          className={`h-full w-[200%] text-cyan-400 fill-current opacity-70 transition-transform duration-1000 ${
            isPlaying ? "translate-x-[-20%] animate-pulse" : ""
          }`}
        >
          <path d="M0.00,49.98 C150.00,150.00 349.81,-49.98 500.00,49.98 L500.00,150.00 L0.00,150.00 Z" />
        </svg>
      </div>

      {/* Shallow Foam Wave */}
      <div className="absolute inset-x-0 bottom-28 h-16 overflow-hidden">
        <svg viewBox="0 0 500 150" preserveAspectRatio="none" className="h-full w-full text-cyan-300 fill-current opacity-80">
          <path d="M0.00,49.98 C200.00,120.00 300.00,-20.00 500.00,49.98 L500.00,150.00 L0.00,150.00 Z" />
        </svg>
      </div>

      {/* Golden Sandy Beach */}
      <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-amber-200 to-amber-100 shadow-inner">
        {/* Beach Props (Seashells, Starfish) */}
        <span className="absolute bottom-6 left-8 text-2xl drop-shadow">🐚</span>
        <span className="absolute bottom-8 right-16 text-2xl drop-shadow">⭐</span>
        <span className="absolute bottom-3 right-8 text-xl drop-shadow">🪸</span>
      </div>
    </div>
  );
}

function BeachCharacters({ sceneNumber, isPlaying }: { sceneNumber: number; isPlaying: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Scene 1: Peeking Baby Turtle */}
      {sceneNumber === 1 && (
        <div className="relative">
          <div className="text-8xl drop-shadow-2xl">🐚</div>
          <div
            className={`absolute -top-6 right-0 text-7xl transition-transform duration-500 ${
              isPlaying ? "translate-y-[-10px] rotate-6" : ""
            }`}
          >
            🐢
          </div>
          <span className="absolute -top-8 -left-4 text-3xl animate-bounce">✨</span>
        </div>
      )}

      {/* Scene 2: Baby Turtle Crawling on Sand */}
      {sceneNumber === 2 && (
        <div className="relative flex flex-col items-center">
          <div className={`text-8xl transition-all duration-700 ${isPlaying ? "translate-x-6 scale-110" : ""}`}>
            🐢
          </div>
          {/* Crawling flipper trail */}
          <div className="mt-2 flex gap-1.5 opacity-60">
            <span className="h-1.5 w-3 rounded-full bg-amber-400" />
            <span className="h-1.5 w-3 rounded-full bg-amber-400" />
            <span className="h-1.5 w-3 rounded-full bg-amber-400" />
          </div>
        </div>
      )}

      {/* Scene 3: Little Crab Sandcastle & Water Splash */}
      {sceneNumber === 3 && (
        <div className="relative flex items-center justify-center gap-4">
          <div className={`text-7xl transition-transform duration-300 ${isPlaying ? "rotate-12 animate-bounce" : ""}`}>
            🦀
          </div>
          <div className="text-8xl drop-shadow-xl">🏰</div>
          <div className={`text-6xl ${isPlaying ? "animate-pulse" : ""}`}>💦</div>
        </div>
      )}

      {/* Scene 4: Joyful Swimming Turtle Celebration */}
      {sceneNumber >= 4 && (
        <div className="relative flex flex-col items-center">
          <div className="relative">
            <div className={`text-8xl transition-transform duration-500 ${isPlaying ? "scale-115 animate-bounce" : ""}`}>
              🐢
            </div>
            <span className="absolute -top-4 -right-4 text-4xl animate-spin">🎉</span>
            <span className="absolute -top-4 -left-4 text-3xl animate-bounce">🌊</span>
          </div>
          <div className="mt-2 flex gap-2 text-2xl">
            <span>🐠</span>
            <span>🐬</span>
            <span>🌟</span>
          </div>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// VEHICLE HEROES THEME (Fire Truck, Digger, Train)
// -------------------------------------------------------------
function VehicleBackground({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-sky-400 via-sky-200 to-emerald-200">
      {/* Rolling Hills */}
      <div className="absolute inset-x-0 bottom-24 h-32 rounded-t-[100%] bg-emerald-300/80" />
      <div className="absolute inset-x-0 bottom-20 h-28 rounded-t-[80%] bg-emerald-400" />

      {/* Asphalt Road */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-zinc-800 shadow-2xl flex items-center justify-center">
        {/* Animated Dashed Road Lines */}
        <div className={`h-2 w-full border-b-4 border-dashed border-amber-300 ${isPlaying ? "animate-pulse" : ""}`} />
      </div>
    </div>
  );
}

function VehicleCharacters({ sceneNumber, isPlaying }: { sceneNumber: number; isPlaying: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {/* Fire Engine with flashing light */}
      <div className="relative">
        <div className={`text-9xl transition-transform duration-500 ${isPlaying ? "scale-110 translate-x-2" : ""}`}>
          🚒
        </div>
        {isPlaying && <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-4xl animate-ping">🚨</span>}
      </div>

      {sceneNumber === 2 && (
        <div className="mt-2 flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-sm shadow">
          <span>🐱</span>
          <span className="font-bold text-zinc-800">Meow! Kitten rescued!</span>
        </div>
      )}
      {sceneNumber >= 3 && (
        <div className="mt-2 flex gap-3 text-3xl animate-bounce">
          <span>💦</span>
          <span>🌟</span>
          <span>🏆</span>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// JUNGLE & ANIMAL SAFARI THEME
// -------------------------------------------------------------
function JungleBackground({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-amber-100 via-emerald-100 to-emerald-300">
      {/* Giant Jungle Leaves */}
      <div className="absolute top-2 left-2 text-6xl opacity-80">🌴</div>
      <div className="absolute top-4 right-2 text-6xl opacity-80">🌿</div>
      <div className={`absolute top-24 left-1/4 text-3xl ${isPlaying ? "animate-bounce" : ""}`}>🦋</div>

      {/* Grassy Ground with Flowers */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-emerald-500 to-emerald-400">
        <div className="flex justify-around pt-2 text-2xl">
          <span>🌸</span>
          <span>🌼</span>
          <span>🌺</span>
          <span>🌻</span>
        </div>
      </div>
    </div>
  );
}

function JungleCharacters({ sceneNumber, isPlaying }: { sceneNumber: number; isPlaying: boolean }) {
  return (
    <div className="relative flex items-center justify-center gap-4">
      <div className={`text-8xl transition-all duration-500 ${isPlaying ? "scale-110 -rotate-6" : ""}`}>
        🐘
      </div>
      <div className={`text-7xl transition-all duration-500 ${isPlaying ? "scale-110 rotate-6" : ""}`}>
        🐒
      </div>
      {sceneNumber === 3 && (
        <span className="absolute -top-8 text-5xl animate-bounce">🥭</span>
      )}
      {sceneNumber >= 4 && (
        <span className="absolute -top-8 text-4xl animate-pulse">💖</span>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// DINOSAUR ADVENTURES THEME
// -------------------------------------------------------------
function DinoBackground({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-orange-200 via-amber-100 to-lime-200">
      <div className="absolute top-4 right-6 text-5xl opacity-75">🌋</div>
      <div className={`absolute top-16 left-6 text-3xl ${isPlaying ? "animate-pulse" : ""}`}>☁️</div>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-lime-400" />
    </div>
  );
}

function DinoCharacters({ sceneNumber, isPlaying }: { sceneNumber: number; isPlaying: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      {sceneNumber <= 2 ? (
        <div className="relative">
          <div className={`text-8xl transition-transform ${isPlaying ? "animate-bounce" : ""}`}>🥚</div>
          <span className="absolute -top-4 -right-2 text-3xl animate-ping">✨</span>
        </div>
      ) : (
        <div className="relative">
          <div className={`text-9xl transition-transform duration-500 ${isPlaying ? "scale-110" : ""}`}>🦕</div>
          <span className="absolute -top-4 right-0 text-4xl animate-bounce">🦖</span>
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------
// FRUIT & COUNTING PARTY THEME
// -------------------------------------------------------------
function FruitBackground({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-pink-200 via-yellow-100 to-purple-200">
      <div className={`absolute top-10 left-8 text-3xl ${isPlaying ? "animate-bounce" : ""}`}>🎈</div>
      <div className="absolute top-12 right-8 text-3xl">🎈</div>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-purple-300" />
    </div>
  );
}

function FruitCharacters({ sceneNumber, isPlaying }: { sceneNumber?: number; isPlaying: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`text-7xl transition-transform ${isPlaying ? "scale-115 animate-bounce" : ""}`}>🍓</div>
      <div className={`text-8xl transition-transform ${isPlaying ? "scale-120 animate-pulse" : ""}`}>🍎</div>
      <div className={`text-7xl transition-transform ${isPlaying ? "scale-115 animate-bounce" : ""}`}>🍌</div>
    </div>
  );
}

// -------------------------------------------------------------
// BEDTIME & LULLABY THEME
// -------------------------------------------------------------
function BedtimeBackground({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-indigo-950 via-purple-900 to-slate-900">
      {/* Glowing Crescent Moon */}
      <div className={`absolute top-8 right-8 text-6xl drop-shadow-[0_0_30px_rgba(253,224,71,0.8)] ${isPlaying ? "animate-pulse" : ""}`}>
        🌙
      </div>
      <div className="absolute top-12 left-10 text-2xl">✨</div>
      <div className="absolute top-24 left-1/2 text-xl">⭐</div>
      <div className="absolute top-36 right-16 text-2xl">✨</div>

      {/* Fluffy Sleep Clouds */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-indigo-900/90 to-transparent flex justify-around">
        <span className="text-6xl opacity-40">☁️</span>
        <span className="text-7xl opacity-50">☁️</span>
        <span className="text-6xl opacity-40">☁️</span>
      </div>
    </div>
  );
}

function BedtimeCharacters({ sceneNumber, isPlaying }: { sceneNumber?: number; isPlaying: boolean }) {
  return (
    <div className="relative flex flex-col items-center">
      <div className={`text-9xl transition-transform duration-700 drop-shadow-[0_0_35px_rgba(250,204,21,0.7)] ${isPlaying ? "scale-110" : ""}`}>
        ⭐
      </div>
      <div className="mt-3 flex items-center gap-2 rounded-full bg-white/20 px-3 py-1 text-xs text-white backdrop-blur-md">
        <span>💤</span>
        <span className="font-semibold">Sweet Dreams little friend</span>
      </div>
    </div>
  );
}

// -------------------------------------------------------------
// GENERIC / FALLBACK PLAYROOM
// -------------------------------------------------------------
function DefaultPlayroomBackground({ isPlaying }: { isPlaying: boolean }) {
  return (
    <div className="absolute inset-0 bg-gradient-to-b from-amber-100 via-rose-100 to-indigo-100">
      <div className={`absolute top-6 left-6 text-3xl ${isPlaying ? "animate-spin" : ""}`}>⭐</div>
      <div className="absolute top-8 right-6 text-3xl">🌈</div>
      <div className="absolute inset-x-0 bottom-0 h-28 bg-indigo-200" />
    </div>
  );
}

function GenericPlayroomCharacter({ emoji, isPlaying }: { emoji: string; isPlaying: boolean }) {
  return (
    <div className="relative">
      <div className={`text-9xl transition-transform duration-500 drop-shadow-xl ${isPlaying ? "scale-110 animate-bounce" : ""}`}>
        {emoji || "🧸"}
      </div>
      {isPlaying && <span className="absolute -top-4 -right-4 text-4xl animate-ping">✨</span>}
    </div>
  );
}
