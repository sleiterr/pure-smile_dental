import Image from "next/image";
import type { DENTAL_ANXIETY_BANNER_QUERY_RESULT } from "@/sanity/types";
import { clsx } from "clsx";

import CtaPrimary from "../Button/CtaPrimary";
import { MoveRight } from "lucide-react";

const DentalAnxietyBanner = ({ data }: DentalAnxietyBannerProps) => {
  if (!data) return null;

  return (
    <div
      className={clsx(
        "grid grid-cols-2",
        "relative z-10 mt-40 -mb-65",
        "w-[calc(100%-40px)] max-w-300 min-h-111.5",

        "bg-emergency-banner shadow-anxiety-banner rounded-[28px]",
      )}
    >
      <div className="relative overflow-hidden rounded-l-[28px]">
        {data.image?.asset?.url && (
          <Image
            src={data.image.asset.url}
            alt={data.image.alt ?? ""}
            fill
            sizes="(min-width: 1200px) 600px, 50vw"
            className="object-cover"
          />
        )}
      </div>
      <div className="flex flex-col justify-center px-15 py-14.5">
        <span className="font-semibold text-xs text-white/80 uppercase tracking-[1.6px] pb-4.5">
          {data.eyebrow}
        </span>
        <h4 className="font-heading font-bold text-[43px] text-secondary w-109 pb-4">
          {data.title}
        </h4>
        <p className="font-normal text-[15px] text-white/80 w-93.75">
          {data.text}
        </p>
        <div className="mt-7.5">
          {data.linkUrl && data.linkLabel && (
            <CtaPrimary
              href={data.linkUrl}
              className="group text-sm text-quinary md:py-3.5 md:px-5"
            >
              {data.linkLabel}
              <MoveRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </CtaPrimary>
          )}
        </div>
      </div>
    </div>
  );
};

export default DentalAnxietyBanner;

type DentalAnxietyBannerProps = {
  data: DENTAL_ANXIETY_BANNER_QUERY_RESULT;
};
