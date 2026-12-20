import { Crown } from "lucide-react";

type RoyalOrnamentProps = {
  tone?: "light" | "dark";
  className?: string;
};

/** Centered champagne-gold hairline wings flanking a delicate royal crown. */
export const RoyalOrnament = ({ tone = "dark", className = "" }: RoyalOrnamentProps) => {
  const lineColor = tone === "light" ? "#e6c98e" : "#c8a464";
  const iconColor = tone === "light" ? "text-[#ead2a2]" : "text-[#9e4440]";

  return (
    <div
      aria-hidden="true"
      className={`mx-auto flex items-center justify-center gap-3 ${className}`}
    >
      <span
        className="h-px w-10 md:w-16"
        style={{ background: `linear-gradient(to right, transparent, ${lineColor})` }}
      ></span>
      <span className="h-1 w-1 rotate-45" style={{ backgroundColor: lineColor }}></span>
      <Crown size={14} strokeWidth={1.6} className={iconColor} />
      <span className="h-1 w-1 rotate-45" style={{ backgroundColor: lineColor }}></span>
      <span
        className="h-px w-10 md:w-16"
        style={{ background: `linear-gradient(to left, transparent, ${lineColor})` }}
      ></span>
    </div>
  );
};
