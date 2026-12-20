import { Volume2, VolumeX } from "lucide-react";

export const MusicButton = ({ muted, onToggle }: { muted: boolean; onToggle: () => void }) => {
  return (
    <button
      onClick={onToggle}
      aria-label={muted ? "Activar sonido" : "Silenciar"}
      className="fixed text-[#faf6f0] backdrop-blur-sm border border-[#d6b87c]/45 bg-[#9e4440]/95 shadow-[0_10px_25px_-5px_rgba(74,30,29,0.35)] caret-transparent flex items-center justify-center outline-[3px] text-center z-50 p-3 rounded-full right-6 bottom-6 transition-colors hover:bg-[#873834]"
    >
      {muted ? <VolumeX size={20} strokeWidth={1.75} /> : <Volume2 size={20} strokeWidth={1.75} />}
    </button>
  );
};
