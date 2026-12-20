import { Crown } from "lucide-react";

export const SectionDivider = () => {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-4 bg-[#faf6f0] px-6 py-8 text-[#c8a464]"
    >
      <span
        className="h-px w-20 md:w-36"
        style={{ background: "linear-gradient(to right, transparent, #c8a464)" }}
      ></span>
      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#c8a464]/50 bg-[#fdfbf7] text-[#9e4440] shadow-xs">
        <Crown size={13} strokeWidth={1.75} />
      </span>
      <span
        className="h-px w-20 md:w-36"
        style={{ background: "linear-gradient(to left, transparent, #c8a464)" }}
      ></span>
    </div>
  );
};
