import Image from "next/image";
import type { DENTAL_ANXIETY_BANNER_QUERY_RESULT } from "@/sanity/types";
import { clsx } from "clsx";

import CtaPrimary from "../Button/CtaPrimary";

type DentalAnxietyBannerProps = {
  data: DENTAL_ANXIETY_BANNER_QUERY_RESULT;
};

const DentalAnxietyBanner = ({ data }: DentalAnxietyBannerProps) => {
  if (!data) return null;

  return (
    <div
      className={clsx(
        "grid grid-cols-2",
        "absolute bottom-0 left-1/2 z-10 -translate-x-1/2 translate-y-1/2 ",
        "w-[calc(100%_-_40px)] max-w-[1200px] min-h-[446px]",

        "bg-emergency-banner shadow-banner rounded-[28px]",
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
        <h4 className="font-heading font-bold text-[43px] text-secondary w-[436px] pb-[16px]">
          {data.title}
        </h4>
        <p className="font-normal text-[15px] text-white/80 w-[375px]">
          {data.text}
        </p>
        <div className="mt-[30px]">
          {data.linkUrl && data.linkLabel && (
            <CtaPrimary
              href={data.linkUrl}
              className="text-sm text-quinary md:py-3.5 md:px-5"
            >
              {data.linkLabel}
            </CtaPrimary>
          )}
        </div>
      </div>
    </div>
  );
};

export default DentalAnxietyBanner;
