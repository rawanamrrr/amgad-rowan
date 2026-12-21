import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";
import { EntranceQr } from "@/sections/DayDetailsSection/components/EntranceQr";
import champagne from "@/assets/champagne.png";
import couplePhoto from "@/assets/rsvp-couple-photo.jpg";
import { LocationCard } from "@/sections/DayDetailsSection/components/LocationCard";
import { LocationActions } from "@/sections/DayDetailsSection/components/LocationActions";

// Couple photo is hidden for now: set to true to show it again.
const SHOW_COUPLE_PHOTO = true;

// The section's background matches the couple portrait's warm paper tone (#e7daca),
// so the photo and everything under it read as one continuous surface.
export const DayDetailsSection = () => {
  const { t } = useLanguage();
  return (
    <section className="bg-[#e7daca]">
      {/* Blend in: eases the countdown's royal simon into the portrait's warm paper. */}
      <div
        aria-hidden="true"
        className="-mt-px h-20 md:h-36"
        style={{
          background:
            "linear-gradient(to bottom, #c96b63 0%, #d2877d 25%, #dba499 50%, #e1bfb2 75%, #e7daca 100%)",
        }}
      ></div>

      {SHOW_COUPLE_PHOTO && (
      <Reveal>
        <div className="relative mx-auto max-w-2xl overflow-hidden">
          <img src={couplePhoto} alt="" className="block w-full" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #e7daca 0%, transparent 10%, transparent 90%, #e7daca 100%), linear-gradient(to right, #e7daca 0%, transparent 8%, transparent 92%, #e7daca 100%)",
            }}
          ></div>
        </div>
      </Reveal>
      )}

      <div className="px-4 pb-8 pt-4 md:pb-12">
        <Reveal>
          <div className="mx-auto mb-10 max-w-md text-center">
            <img src={champagne} alt="" className="mx-auto mb-10 mt-2 w-14 max-w-full md:w-16" />
            <h2 className="mb-3 font-classic_script_mn text-4xl leading-10 text-[#4a1e1d] md:text-6xl md:leading-[60px]">
              {t("day.title")}
            </h2>
            <p className="font-span text-sm uppercase leading-5 tracking-[1.4px] text-[#9e4440]">
              {t("day.subtitle")}
            </p>
          </div>
        </Reveal>
        <div className="mx-auto flex w-full max-w-md flex-col">
          <Reveal>
            <LocationCard />
          </Reveal>
          <Reveal delay={0.15}>
            <LocationActions />
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-14">
              <EntranceQr variant={4} />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Blend out: eases warm paper into the #faf6f0 sections below. */}
      <div
        aria-hidden="true"
        className="-mb-px h-14 md:h-24"
        style={{
          background:
            "linear-gradient(to bottom, #e7daca 0%, #ede3d6 35%, #f3ece2 70%, #faf6f0 100%)",
        }}
      ></div>
    </section>
  );
};
