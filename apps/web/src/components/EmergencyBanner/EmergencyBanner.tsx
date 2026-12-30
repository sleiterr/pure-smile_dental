import clsx from "clsx";
import CtaPrimary from "../Button/CtaPrimary";
import { formatPhone } from "@/components/ClinicWidget/utils";

import { PhoneIcon } from "../icons/icons";
import { MoveRight } from "lucide-react";

import type { EMERGENCY_BANNER_QUERY_RESULT } from "@/sanity/types";
type Props = {
  data: EMERGENCY_BANNER_QUERY_RESULT;
  callLabel?: string | null;
};

const EmergencyBanner = ({ data, callLabel }: Props) => {
  if (!data) return null;

  return (
    <div
      className={clsx(
        "grid grid-cols-2",
        "absolute bottom-0 left-1/2 z-10 -translate-x-1/2 translate-y-1/2 ",
        "w-[calc(100%-40px)] max-w-285 min-h-37",
        "bg-emergency-banner shadow-banner border border-accent/20 rounded-[20px] px-8.5 py-6.5",
      )}
    >
      <div className="">
        <span className="inline-flex items-center gap-3 font-semibold text-[11px] text-quaternary uppercase pb-2">
          <span
            aria-hidden="true"
            className="size-2 shrink-0 rounded-full bg-accent ring-5 ring-accent/12"
          />
          {data.eyebrow}
        </span>
        <h4 className="font-heading font-bold text-[27px] text-secondary">
          {data.title}
        </h4>
        <p className="font-normal text-[15px] text-white/70">{data.text}</p>
      </div>
      <div className="flex items-center justify-center gap-6.5">
        {callLabel && data.callLabel && (
          <CtaPrimary
            href={`tel:${callLabel}`}
            className="shadow-cta md:py-3.75 md:px-5 text-sm"
          >
            <PhoneIcon className="size-4.75 shrink-0" />
            <div className="">
              {data.callLabel} {callLabel.trim().startsWith("+45") && "+45 "}
              {formatPhone(callLabel)}
            </div>
          </CtaPrimary>
        )}
        <CtaPrimary href="/emergency" variant="text">
          About acute toothache
          <MoveRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </CtaPrimary>
      </div>
    </div>
  );
};

export default EmergencyBanner;
