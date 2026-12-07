import Image from "next/image";
import { Sparkles, CalendarDays } from "lucide-react";

import { ToothIcon } from "../icons/icons";
import Eyebrow from "../ui/Eyebrow";
import CtaPrimary from "../Button/CtaPrimary";
import Rating from "./Rating";
import ClinicWidget from "../ClinicWidget/ClinicWidget";

import type {
  CLINIC_INFO_QUERY_RESULT,
  HOME_PAGE_QUERY_RESULT,
} from "@/sanity/types";

export type HeroSectionProps = {
  data: HOME_PAGE_QUERY_RESULT;
  clinic: CLINIC_INFO_QUERY_RESULT;
};

const Hero = ({ data, clinic }: HeroSectionProps) => {
  const imageUrl = data?.heroImage?.asset?.url;

  return (
    <section id="hero" className="relative w-full aspect-1440/860 min-h-125">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt="Hero Image"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
      )}
      <div className="pointer-events-none absolute inset-0 z-1 bg-(image:--gradient-hero-overlay)" />
      <div className="absolute z-10 inset-0 flex flex-col justify-center left-30 w-150">
        {/* Eyebrow */}
        <Eyebrow icon={<Sparkles className="text-icon w-5 h-5" />}>
          {data?.heroEyebrow}
        </Eyebrow>

        <div className="flex flex-col w-150 max-w-full mb-10">
          {data?.heroTitle && (
            <h1 className="font-heading font-bold text-6xl text-tertiary leading-[1.15] tracking-[-2.5px] pb-4">
              {data.heroTitle}{" "}
              <span className="text-quaternary">{data.heroTitleAccent}</span>{" "}
              <span>{data.heroTitleEnd}</span>
            </h1>
          )}
          <p className="font-normal text-xl w-130.75">{data?.heroText}</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <CtaPrimary className="shadow-cta" href={`tel:${data?.heroPhone}`}>
            <CalendarDays className="size-5.5" /> {data?.heroCallButton}
          </CtaPrimary>
          <CtaPrimary
            href="#"
            className="bg-transparent text-quaternary! border border-quaternary hover:bg-quaternary/10 hover:text-quinary!
           transition-colors duration-300"
          >
            <ToothIcon className="size-5" /> {data?.heroPrimaryButton}
          </CtaPrimary>
        </div>
        <Rating data={data?.heroStatus} />
      </div>
      {clinic && <ClinicWidget clinic={clinic} />}
    </section>
  );
};

export default Hero;
