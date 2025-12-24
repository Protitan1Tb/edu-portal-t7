import { SunIcon, MoonIcon } from "./Icons";

interface ThemeToggleProps {
  isDark?: boolean;
  onChange?: (isDark: boolean) => void;
}

export function ThemeToggle({ isDark = false, onChange }: ThemeToggleProps) {
  return (
    <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full">
      <SunIcon
        className={`size-4 transition-colors ${!isDark ? "text-amber-500" : "text-slate-400"}`}
      />
      <button
        onClick={() => onChange?.(!isDark)}
        className={`relative w-10 h-5 rounded-full transition-colors ${
          isDark ? "bg-slate-700" : "bg-slate-300"
        }`}
        aria-label="Toggle theme"
      >
        <span
          className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${
            isDark ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
      <MoonIcon
        className={`size-4 transition-colors ${isDark ? "text-indigo-400" : "text-slate-400"}`}
      />
    </div>
  );
}

