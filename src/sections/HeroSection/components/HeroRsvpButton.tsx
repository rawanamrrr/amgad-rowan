import rsvpArrowIcon from "@/assets/rsvp-arrow-icon.svg";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/i18n";

export const HeroRsvpButton = () => {
  const { t } = useLanguage();
  return (
    <Reveal as="button" trigger="intro" variant="fade" duration={0.5} delay={0.6} className="absolute inset-x-0 bottom-8 z-10 flex w-full flex-col items-center justify-center gap-y-2 bg-transparent px-4 py-0 text-center text-white caret-transparent outline-[3px] hover:text-white/80">
      <span className="block w-full text-center text-xs uppercase leading-4 tracking-[0.25em] outline-[3px]">
        {t("hero.rsvp")}
      </span>
      <div className="animate-soft-bounce box-border caret-transparent min-h-[auto] min-w-[auto] outline-[3px] translate-y-[6.07107px] md:translate-y-[7.99287px]">
        <img
          src={rsvpArrowIcon}
          alt="Icon"
          className="box-border caret-transparent h-5 outline-[3px] w-5"
        />
      </div>
    </Reveal>
  );
};
