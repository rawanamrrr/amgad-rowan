import { HeroSection } from "@/sections/HeroSection";
import { CountdownSection } from "@/sections/CountdownSection";
import { DayDetailsSection } from "@/sections/DayDetailsSection";
import { ScheduleSection } from "@/sections/ScheduleSection";
import { DressCodeSection } from "@/sections/DressCodeSection";
import { RsvpSection } from "@/sections/RsvpSection";
import { FooterSection } from "@/sections/FooterSection";

export const MainContent = () => {
  return (
    <main className="bg-[#faf6f0] box-border caret-transparent outline-[3px]">
      <HeroSection />
      <CountdownSection />
      <DayDetailsSection />
      <ScheduleSection />
      <RsvpSection />
      <DressCodeSection />
      <FooterSection />
    </main>
  );
};
