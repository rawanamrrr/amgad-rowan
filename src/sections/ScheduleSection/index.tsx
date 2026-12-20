import { Reveal } from "@/components/Reveal";
import { RoyalOrnament } from "@/components/RoyalOrnament";
import { useLanguage } from "@/i18n";
import { ScheduleTimeline } from "@/sections/ScheduleSection/components/ScheduleTimeline";

export const ScheduleSection = () => {
  const { t } = useLanguage();
  return (
    <section className="relative box-border overflow-hidden bg-[#faf6f0] pt-4 md:pt-8">
      <Reveal>
        <div className="mx-auto mb-12 max-w-screen-md px-6 text-center">
          <RoyalOrnament className="mb-3" />
          <h2 className="mb-3 font-classic_script_mn text-5xl leading-[48px] text-[#4a1e1d] md:text-6xl md:leading-[60px]">
            {t("sch.title")}
          </h2>
          <p className="text-sm uppercase leading-5 tracking-[1.4px] text-[#9e4440]">
            {t("sch.subtitle")}
          </p>
        </div>
      </Reveal>
      <ScheduleTimeline />
    </section>
  );
};
