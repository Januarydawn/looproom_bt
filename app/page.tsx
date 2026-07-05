"use client";

import { useEffect, useRef, useState } from "react";

const fragments = [
  "stay soft",
  "slow bloom",
  "afterimage",
  "small loop",
  "half light",
  "breathe in",
  "night note",
  "near here",
  "still moving",
  "warm static",
];

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [audioReady, setAudioReady] = useState(true);
  const [message, setMessage] = useState("public/loop.mp3 を置くと音が鳴ります");

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  async function handlePlay() {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      await audio.play();
      setIsPlaying(true);
      setAudioReady(true);
      setMessage("loop is playing");
    } catch {
      setIsPlaying(false);
      setMessage("音源がまだ無いか、再生できません");
    }
  }

  function handleStop() {
    const audio = audioRef.current;
    if (!audio) return;

    audio.pause();
    audio.currentTime = 0;
    setIsPlaying(false);
    setMessage(audioReady ? "stopped" : "音源がまだ無くても画面は使えます");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050509] text-zinc-100">
      <div className="breathing-bg" />
      <div className="grain" />

      <section className="relative z-10 flex min-h-screen items-center justify-center px-5 py-10">
        <div className="w-full max-w-3xl">
          <div className="mb-10 text-center sm:mb-14">
            <p className="mb-3 text-xs uppercase tracking-[0.42em] text-emerald-200/70">
              Bloom Tapes Study
            </p>
            <h1 className="text-5xl font-semibold tracking-normal text-white sm:text-7xl">
              Loop Room
            </h1>
            <p className="mx-auto mt-5 max-w-md text-balance text-sm leading-6 text-zinc-300 sm:text-base">
              A tiny room for one loop, a dark screen, and a few words that do
              not need to land.
            </p>
          </div>

          <div className="relative mx-auto flex min-h-[380px] w-full max-w-2xl items-center justify-center rounded-lg border border-white/10 bg-black/20 p-5 shadow-2xl shadow-black/50 backdrop-blur-md sm:min-h-[430px]">
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
              {fragments.map((fragment, index) => (
                <span
                  className="floating-word absolute rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-zinc-200/80 shadow-lg shadow-black/20 backdrop-blur-sm sm:text-sm"
                  key={fragment}
                  style={
                    {
                      "--x": `${8 + ((index * 19) % 78)}%`,
                      "--y": `${12 + ((index * 29) % 72)}%`,
                      "--delay": `${index * -1.7}s`,
                      "--duration": `${13 + (index % 5) * 2}s`,
                    } as React.CSSProperties
                  }
                >
                  {fragment}
                </span>
              ))}
            </div>

            <div className="relative z-10 w-full max-w-sm rounded-lg border border-white/10 bg-[#09090d]/75 p-5 backdrop-blur-xl sm:p-6">
              <audio
                ref={audioRef}
                src="/loop.mp3"
                loop
                preload="auto"
                onCanPlay={() => {
                  setAudioReady(true);
                  setMessage(isPlaying ? "loop is playing" : "ready");
                }}
                onError={() => {
                  setAudioReady(false);
                  setIsPlaying(false);
                  setMessage("public/loop.mp3 がまだ見つかりません");
                }}
              />

              <div className="mb-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-zinc-500">
                    player
                  </p>
                  <p className="mt-1 text-sm text-zinc-300">{message}</p>
                </div>
                <div
                  className={`h-3 w-3 rounded-full ${
                    isPlaying ? "bg-emerald-300" : "bg-zinc-600"
                  }`}
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  className="rounded-md bg-emerald-200 px-4 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:ring-offset-2 focus:ring-offset-black"
                  type="button"
                  onClick={handlePlay}
                >
                  Play
                </button>
                <button
                  className="rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-zinc-100 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-zinc-300 focus:ring-offset-2 focus:ring-offset-black"
                  type="button"
                  onClick={handleStop}
                >
                  Stop
                </button>
              </div>

              <label className="mt-6 block text-sm text-zinc-300" htmlFor="volume">
                Volume
              </label>
              <div className="mt-3 flex items-center gap-3">
                <input
                  id="volume"
                  className="w-full accent-emerald-200"
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(event) => setVolume(Number(event.target.value))}
                />
                <span className="w-10 text-right text-xs tabular-nums text-zinc-400">
                  {Math.round(volume * 100)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
