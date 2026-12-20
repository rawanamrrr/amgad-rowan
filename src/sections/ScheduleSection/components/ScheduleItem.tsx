import { Reveal } from "@/components/Reveal";

export type ScheduleItemProps = {
  time: string;
  title: string;
  description: string;
  delay?: number;
};

export const ScheduleItem = (props: ScheduleItemProps) => {
  return (
    <Reveal
      as="li"
      variant="up"
      delay={props.delay}
      className="grid grid-cols-[1fr_88px_1fr] items-center gap-x-2 md:grid-cols-[1fr_120px_1fr] md:gap-x-4"
    >
      {/* Left column: royal Roman serif lining numerals */}
      <div className="text-center">
        <span
          dir="ltr"
          className="font-time inline-block text-sm font-medium tracking-[0.06em] text-[#9e4440] sm:text-base md:text-lg"
        >
          {props.time}
        </span>
      </div>

      {/* Center axis diamond dot */}
      <div className="relative flex items-center justify-center">
        <span
          data-timeline-dot
          aria-hidden="true"
          className="h-2.5 w-2.5 rotate-45 bg-[#9e4440] ring-4 ring-[#faf6f0]"
        ></span>
      </div>

      {/* Right column: centered light serif title + subtle subtitle */}
      <div className="text-center">
        <h3 className="font-span text-lg font-normal leading-6 text-[#4a1e1d] sm:text-xl md:text-2xl md:leading-7">
          {props.title}
        </h3>
        <p className="mt-0.5 font-span text-xs italic leading-4 text-[#4a1e1d]/65 md:text-sm">
          {props.description}
        </p>
      </div>
    </Reveal>
  );
};
