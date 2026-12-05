"use client";

import { useTheme } from "next-themes";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

export type ThemePreset = "doomsday" | "obsidian" | "paper";

export const THEME_PRESETS: {
  id: ThemePreset;
  label: string;
  swatch: string;
  mode: "dark" | "light";
  description: string;
}[] = [
  {
    id: "doomsday",
    label: "Doomsday",
    swatch: "#34d353",
    mode: "dark",
    description: "Latverian steel & emerald",
  },
  {
    id: "obsidian",
    label: "Obsidian",
    swatch: "#5B9EFF",
    mode: "dark",
    description: "Deep zinc & blue",
  },
  {
    id: "paper",
    label: "Paper",
    swatch: "#16a34a",
    mode: "light",
    description: "Clean daylight",
  },
];

type SoundKind = "click" | "switch" | "success";

interface StudioContextValue {
  preset: ThemePreset;
  setPreset: (preset: ThemePreset) => void;
  cyclePreset: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  commandOpen: boolean;
  setCommandOpen: React.Dispatch<React.SetStateAction<boolean>>;
  playTick: (kind?: SoundKind) => void;
}

const StudioContext = createContext<StudioContextValue | null>(null);

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [preset, setPresetState] = useState<ThemePreset>("doomsday");
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    const savedPreset = window.localStorage.getItem("portfolio-preset-v3") as ThemePreset | null;
    const savedSound = window.localStorage.getItem("portfolio-sound");

    if (savedPreset && THEME_PRESETS.some((p) => p.id === savedPreset)) {
      setPresetState(savedPreset);
      document.documentElement.setAttribute("data-preset", savedPreset);
      const targetMode = THEME_PRESETS.find((p) => p.id === savedPreset)?.mode ?? "dark";
      setTheme(targetMode);
    } else {
      document.documentElement.setAttribute("data-preset", "doomsday");
      setTheme("dark");
    }

    if (savedSound !== null) {
      setSoundEnabled(savedSound === "true");
    }
  }, [setTheme]);

  useEffect(() => {
    if (resolvedTheme === "light" && preset !== "paper") {
      document.documentElement.setAttribute("data-preset", "paper");
    } else if (resolvedTheme === "dark" && preset === "paper") {
      document.documentElement.setAttribute("data-preset", "doomsday");
    }
  }, [resolvedTheme, preset]);

  const playTick = useCallback(
    (kind: SoundKind = "click") => {
      if (!soundEnabled || typeof window === "undefined") return;
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;

        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          void ctx.resume();
        }

        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(kind === "success" ? 640 : 520, now);
        osc.frequency.exponentialRampToValueAtTime(kind === "success" ? 880 : 300, now + 0.03);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } catch {
        // Ignore audio errors
      }
    },
    [soundEnabled]
  );

  const setPreset = useCallback(
    (next: ThemePreset) => {
      const target = THEME_PRESETS.find((p) => p.id === next);
      if (!target) return;
      setPresetState(next);
      document.documentElement.setAttribute("data-preset", next);
      window.localStorage.setItem("portfolio-preset-v3", next);
      setTheme(target.mode);
      playTick("switch");
    },
    [playTick, setTheme]
  );

  const cyclePreset = useCallback(() => {
    const idx = THEME_PRESETS.findIndex((p) => p.id === preset);
    const next = THEME_PRESETS[(idx + 1) % THEME_PRESETS.length];
    setPreset(next.id);
  }, [preset, setPreset]);

  const handleSetSoundEnabled = useCallback((enabled: boolean) => {
    setSoundEnabled(enabled);
    window.localStorage.setItem("portfolio-sound", String(enabled));
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <StudioContext.Provider
      value={{
        preset,
        setPreset,
        cyclePreset,
        soundEnabled,
        setSoundEnabled: handleSetSoundEnabled,
        commandOpen,
        setCommandOpen,
        playTick,
      }}
    >
      {children}
    </StudioContext.Provider>
  );
}

export function useStudio() {
  const ctx = useContext(StudioContext);
  if (!ctx) {
    throw new Error("useStudio must be used inside StudioProvider");
  }
  return ctx;
}
