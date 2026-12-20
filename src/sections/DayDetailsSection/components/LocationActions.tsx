import { CalendarDays, MapPin } from "lucide-react";
import { useLanguage } from "@/i18n";

const mapsUrl = "https://maps.app.goo.gl/rtptFjcBzcZFQNDN7?g_st=ic";
// .ics file: opens in the phone's own calendar app (Apple Calendar, Samsung, etc.).
// Times are in UTC: 6:00 PM-12:00 AM Cairo time (UTC+2) on Friday 25 Dec 2026.
const CRLF = String.fromCharCode(13, 10);
const icsLines = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//Wedding//EN",
  "CALSCALE:GREGORIAN",
  "BEGIN:VEVENT",
  "UID:wedding-amgad-rowan-20261225@invitation",
  "DTSTAMP:20260101T000000Z",
  "DTSTART:20261225T160000Z",
  "DTEND:20261225T220000Z",
  "SUMMARY:Wedding - Amgad Sultan & Rowan Sanad",
  "LOCATION:Haramlek Hall, Rixos Montazah, Alexandria",
  "BEGIN:VALARM",
  "TRIGGER:-P1D",
  "ACTION:DISPLAY",
  "DESCRIPTION:Wedding tomorrow",
  "END:VALARM",
  "END:VEVENT",
  "END:VCALENDAR",
];
const calendarUrl = "data:text/calendar;charset=utf-8," + encodeURIComponent(icsLines.join(CRLF));

const buttonClass =
  "font-span flex w-full items-center justify-center gap-2 rounded-md border border-[#c8a464]/45 bg-[#fdfbf7] px-4 py-2.5 text-sm font-medium text-[#4a1e1d] shadow-xs transition-colors hover:bg-[#9e4440] hover:text-[#faf6f0] hover:border-[#9e4440]";

export const LocationActions = () => {
  const { t } = useLanguage();

  return (
    <div className="mx-auto mt-4 flex w-full max-w-md flex-col gap-3">
      <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className={buttonClass}>
        <MapPin size={16} />
        {t("loc.maps")}
      </a>
      <a href={calendarUrl} download="wedding.ics" className={buttonClass}>
        <CalendarDays size={16} />
        {t("loc.calendar")}
      </a>
    </div>
  );
};
