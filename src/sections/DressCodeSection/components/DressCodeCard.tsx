import dressCodeIllustration from "@/assets/dress-code-illustration.png";
import { useLanguage } from "@/i18n";
export const DressCodeCard = () => {
  const { t } = useLanguage();
  return (
    <div className="box-border caret-transparent outline-[3px] text-center">
      <img
        src={dressCodeIllustration}
        alt="Ilustración de invitados elegantes"
        className="relative box-border caret-transparent max-w-full outline-[3px] w-full z-10 -mb-8"
      />
      <div className="relative border border-[#c8a464]/55 ring-1 ring-inset ring-[#c8a464]/20 bg-[#fdfbf7] shadow-[0_14px_40px_-12px_rgba(74,30,29,0.14)] box-border caret-transparent outline-[3px] z-0 pt-12 pb-8 px-6 md:px-8 rounded-[32px]">
        <p className="box-border caret-transparent text-base md:text-lg italic leading-[28px] text-[#4a1e1d] text-pretty outline-[3px]">
          {t("dress.desc")}
        </p>
      </div>
    </div>
  );
};
