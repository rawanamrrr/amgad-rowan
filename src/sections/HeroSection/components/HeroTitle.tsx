import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

export const HeroTitle = () => {
  const { t } = useLanguage();
  return (
    <div className="relative z-10 -mt-16 flex w-full flex-col items-center px-4 text-center text-white md:-mt-24 caret-transparent outline-[3px] drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
      <Reveal
        as="p"
        trigger="intro"
        variant="up"
        duration={0.4}
        delay={0}
        className="mb-4 w-full text-center text-xs uppercase leading-5 tracking-[0.28em] outline-[3px] md:text-lg md:leading-7 md:tracking-[0.35em]"
      >
        {t("hero.weAreGettingMarried")}
      </Reveal>
      <div className="w-full text-center font-classic_script_mn outline-[3px]">
        <Reveal
          as="span"
          trigger="intro"
          variant="fade"
          duration={0.6}
          delay={0.1}
          className="font-names block w-full overflow-visible py-2 text-center text-[clamp(2.65rem,11.5vw,5.5rem)] leading-[1.2] outline-[3px] md:py-3"
        >
          {t("names.first")}
        </Reveal>
        <Reveal
          as="span"
          trigger="intro"
          variant="scale"
          duration={0.35}
          delay={0.2}
          className="font-names my-1 block w-full text-center text-3xl leading-9 outline-[3px] md:text-5xl md:leading-[48px]"
        >
          {t("names.and")}
        </Reveal>
        <Reveal
          as="span"
          trigger="intro"
          variant="fade"
          duration={0.6}
          delay={0.3}
          className="font-names block w-full overflow-visible py-2 text-center text-[clamp(2.65rem,11.5vw,5.5rem)] leading-[1.2] outline-[3px] md:py-3"
        >
          {t("names.second")}
        </Reveal>
      </div>
      <Reveal
        as="p"
        trigger="intro"
        variant="up"
        duration={0.4}
        delay={0.45}
        className="mt-5 w-full text-center text-xs uppercase leading-5 tracking-[0.22em] outline-[3px] md:text-lg md:leading-7 md:tracking-[0.25em]"
      >
        {t("hero.date")}
      </Reveal>
    </div>
  );
};
