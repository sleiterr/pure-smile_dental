import { clsx } from "clsx";
import { CalendarDays } from "lucide-react";

import PhoneHoursToday from "./PhoneHoursToday";

import { CLINIC_INFO_QUERY_RESULT } from "@/sanity/types";
import { DAY_LABELS } from "./utils";

const OpeningHours = ({
  openingHours,
  phoneHours,
  phone,
}: OpeningHoursProps) => {
  return (
    <div className="py-5 px-8">
      <div className="flex items-center gap-3">
        <div
          className={clsx(
            "flex items-center justify-center",
            "bg-mint-soft w-10 h-10 rounded-xl",
          )}
        >
          <CalendarDays size={20} className="text-tertiary/60" />
        </div>
        <div className="">
          <span className="font-semibold text-septenary text-[11px] tracking-[1.4px] uppercase">
            Opening Hours
          </span>
          <h4 className="font-heading font-bold text-tertiary text-lg">
            This week
          </h4>
        </div>
      </div>
      <div className="">
        <ul className="flex flex-col mt-4">
          {openingHours?.map((item) => (
            <li
              key={item._key}
              className="flex items-center justify-between py-1.75 border-b border-hours-border"
            >
              <p className="font-medium text-sm">
                {item.day ? DAY_LABELS[item.day] : ""}
              </p>
              <p className="font-semibold text-tertiary text-sm">
                {item.open && item.close
                  ? `${item.open} - ${item.close}`
                  : "Closed"}
              </p>
            </li>
          ))}
        </ul>
      </div>
      <PhoneHoursToday phoneHours={phoneHours} phone={phone} />
    </div>
  );
};

export default OpeningHours;

type OpeningHoursProps = {
  openingHours: NonNullable<CLINIC_INFO_QUERY_RESULT>["openingHours"];
  phoneHours: NonNullable<CLINIC_INFO_QUERY_RESULT>["phoneHours"];
  phone: NonNullable<CLINIC_INFO_QUERY_RESULT>["phone"];
};
