import { Reveal } from "@/components/Reveal";
import { RoyalOrnament } from "@/components/RoyalOrnament";
import { useLanguage } from "@/i18n";
import { RsvpForm } from "@/sections/RsvpSection/components/RsvpForm";

export const RsvpSection = () => {
  const { t } = useLanguage();

  return (
    <section className="bg-[#faf6f0] py-16 md:py-24">
      <div className="mx-auto max-w-md px-4">
        <Reveal>
          <div className="mb-8 text-center">
            <RoyalOrnament className="mb-3" />
            <h2 className="mb-3 font-classic_script_mn text-4xl leading-10 text-[#4a1e1d] md:text-6xl md:leading-[60px]">
              {t("hero.rsvp")}
            </h2>
            <p className="font-span text-sm uppercase leading-5 tracking-[1.4px] text-[#9e4440]">
              {t("rsvp.subtitle")}
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.15}>
          <RsvpForm />
        </Reveal>
      </div>
    </section>
  );
};
