import { useLanguage } from "@/i18n";
export const Credit = () => {
  const { t } = useLanguage();
  return (
    <div className="bg-[#faf6f0] box-border caret-transparent outline-[3px] text-center border-[#c8a464]/25 py-4 border-t border-solid">
      <p className="text-[#4a1e1d]/70 text-xs font-medium box-border caret-transparent leading-4 opacity-100 outline-[3px] md:opacity-0">
        {t("credit.madeBy")}{" "}
        <a
          href="https://invitations.digitivaa.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="font-black text-[#9e4440] box-border caret-transparent outline-[3px] underline hover:text-[#4a1e1d]"
        >
          Digitiva
        </a>
      </p>
    </div>
  );
};
