import { useLanguage } from "@/i18n";
import { RoyalOrnament } from "@/components/RoyalOrnament";
import entranceQr from "@/assets/entrance-qr.jpg";
import monogram from "@/assets/monogram-ar.png";

export type QrVariant = 1 | 2 | 3 | 4;

const GOLD = "#c8a464";

/** Small gold corner flourish (an L with an inner L and a diamond). */
const Corner = ({ className, color = GOLD }: { className: string; color?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 40 40" className={`absolute h-9 w-9 ${className}`} fill="none" stroke={color} strokeWidth="1.2">
    <path d="M2 38V2h36" />
    <path d="M8 38V8h30" opacity=".6" />
    <rect x="11" y="11" width="5" height="5" transform="rotate(45 13.5 13.5)" fill={color} stroke="none" />
  </svg>
);

const Corners = ({ color }: { color?: string }) => (
  <>
    <Corner color={color} className="left-2 top-2" />
    <Corner color={color} className="right-2 top-2 rotate-90" />
    <Corner color={color} className="bottom-2 right-2 rotate-180" />
    <Corner color={color} className="bottom-2 left-2 -rotate-90" />
  </>
);

const QrImg = ({ className = "" }: { className?: string }) => (
  <img src={entranceQr} alt="Entrance QR code" className={`block w-full ${className}`} />
);

export const EntranceQr = ({ variant }: { variant: QrVariant }) => {
  const { t } = useLanguage();

  const Heading = ({ light = false }: { light?: boolean }) => (
    <>
      <h3 className={`mb-2 font-classic_script_mn text-4xl leading-[48px] md:text-5xl ${light ? "text-[#f3e3c3]" : "text-[#4a1e1d]"}`}>
        {t("qr.title")}
      </h3>
      <p className={`mx-auto max-w-xs font-span text-sm uppercase leading-6 tracking-[1.4px] ${light ? "text-[#e6c98e]" : "text-[#9e4440]"}`}>
        {t("qr.desc")}
      </p>
    </>
  );

  // 1. Gold double frame with corner flourishes, crown ornament on top.
  if (variant === 1)
    return (
      <div className="relative mx-auto w-full max-w-md bg-[#fdfbf7] px-8 py-12 text-center shadow-[0_14px_40px_-12px_rgba(74,30,29,0.16)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-[#c8a464]/70"></div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-[18px] border border-[#c8a464]/35"></div>
        <Corners />
        <RoyalOrnament className="mb-4" />
        <Heading />
        <div className="mx-auto mt-7 w-full max-w-[220px] border border-[#c8a464]/60 bg-white p-2.5 outline outline-1 outline-offset-4 outline-[#c8a464]/40">
          <QrImg />
        </div>
        <RoyalOrnament className="mt-8" />
      </div>
    );

  // 2. Deep burgundy royal pass with gold frame and a cream QR plate.
  if (variant === 2)
    return (
      <div className="relative mx-auto w-full max-w-md px-8 py-12 text-center shadow-[0_20px_50px_-14px_rgba(74,30,29,0.5)]"
        style={{ background: "radial-gradient(ellipse at top, #6b2a28 0%, #4a1e1d 60%, #3a1716 100%)" }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-3 border border-[#e6c98e]/60"></div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-[18px] border border-[#e6c98e]/25"></div>
        <Corners color="#e6c98e" />
        <RoyalOrnament tone="light" className="mb-4" />
        <Heading light />
        <div className="mx-auto mt-7 w-full max-w-[220px] rounded-sm bg-[#fdfbf7] p-3 ring-1 ring-[#e6c98e] ring-offset-4 ring-offset-[#4a1e1d]">
          <QrImg />
        </div>
        <RoyalOrnament tone="light" className="mt-8" />
      </div>
    );

  // 3. Palace arch, echoing Haramlek's windows.
  if (variant === 3)
    return (
      <div className="mx-auto w-full max-w-sm">
        <div className="relative rounded-t-[200px] border border-[#c8a464]/70 bg-[#fdfbf7] p-2 shadow-[0_14px_40px_-12px_rgba(74,30,29,0.16)]">
          <div className="rounded-t-[192px] border border-[#c8a464]/40 px-8 pb-10 pt-16 text-center">
            <RoyalOrnament className="mb-4" />
            <Heading />
            <div className="mx-auto mt-7 w-full max-w-[210px] border border-[#c8a464]/60 bg-white p-2.5">
              <QrImg />
            </div>
          </div>
        </div>
      </div>
    );

  // 4. No card: QR in a gold medallion frame with the couple's monogram.
  return (
    <div className="mx-auto w-full max-w-md text-center">
      <img src={monogram} alt="" className="mx-auto mb-4 w-16 opacity-90" />
      <Heading />
      <div className="relative mx-auto mt-8 w-full max-w-[300px] p-6">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 border border-[#c8a464]"></div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-1.5 border border-[#c8a464]/40"></div>
        <Corners />
        <div className="bg-white p-2 shadow-[0_10px_30px_-10px_rgba(74,30,29,0.25)]">
          <QrImg />
        </div>
      </div>
      <p className="mt-6 font-classic_script_mn text-2xl leading-8 text-[#9e4440]">{t("qr.closing")}</p>
    </div>
  );
};
