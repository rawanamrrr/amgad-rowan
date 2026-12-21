import { useState } from "react";
import { Clock, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";
import haramlekSketch from "@/assets/haramlek-sketch.png";

export const LocationCard = () => {
  const { t } = useLanguage();
  const [mapLoaded, setMapLoaded] = useState(false);

  return (
    <div className="mx-auto w-full max-w-md rounded-xl border border-[#c8a464]/55 ring-1 ring-inset ring-[#c8a464]/20 bg-[#fdfbf7] font-span px-5 pb-6 pt-8 text-center shadow-[0_14px_40px_-12px_rgba(74,30,29,0.14)]">
      <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#c8a464]/60 bg-[#f7efe6] text-[#9e4440] ring-4 ring-[#fdfbf7]">
        <MapPin size={24} strokeWidth={1.75} />
      </span>
      <h3 className="mb-2 text-2xl leading-8 text-[#4a1e1d]">{t("loc.title")}</h3>
      <p className="mb-1 text-lg font-semibold leading-7 text-[#9e4440]">{t("venue.name")}</p>
      <p className="mb-2 text-sm leading-6 text-[#4a1e1d]/80">{t("venue.address")}</p>
      <p className="mb-4 flex items-center justify-center gap-2 text-sm text-[#4a1e1d]/80">
        <Clock size={14} />
        <span>{t("loc.hours")}</span>
      </p>
      <img
        src={haramlekSketch}
        alt="Palestine Montaza hotel"
        className="mx-auto mb-5 w-full max-w-[300px] opacity-90"
      />
      <div className="relative h-44 w-full overflow-hidden rounded-lg bg-[#f3ebe4]">
        {!mapLoaded && (
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-pulse bg-[#f3ebe4]"
          />
        )}
        <iframe
          title="Palestine Montaza hotel, Alexandria"
          src="https://maps.google.com/maps?q=Palestine+Montaza+hotel+Alexandria&z=16&output=embed"
          loading="eager"
          onLoad={() => setMapLoaded(true)}
          referrerPolicy="no-referrer-when-downgrade"
          className={`relative z-10 h-full w-full border-0 transition-opacity duration-300 ${mapLoaded ? "opacity-100" : "opacity-0"}`}
        ></iframe>
      </div>
    </div>
  );
};
