"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import PhoneHoursModal from "./PhoneHoursModal";
import { MoveRight } from "lucide-react";

import { isPhoneOpenNow } from "./utils";
import { CLINIC_INFO_QUERY_RESULT } from "@/sanity/types";

const PhoneHoursToday = ({ phoneHours, phone }: PhoneHoursTodayProps) => {
  const [open, setOpen] = useState<boolean | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // mount effect to update open status every minute
  useEffect(() => {
    const update = () => setOpen(isPhoneOpenNow(phoneHours));
    update();
    const id = setInterval(update, 60_000);
    return () => clearInterval(id);
  }, [phoneHours]);

  // if there are no phone hours, don't render anything
  if (!phoneHours?.length) return null;

  return (
    <div className="mt-3.5 flex items-center justify-between">
      <div className="">
        <h4 className="font-normal text-[10px] uppercase">Phone Hours Today</h4>
        {open !== null && (
          <span
            className={clsx(
              "font-medium text-xs",
              open ? "text-octonary" : "text-nonary",
            )}
          >
            {open ? "Open" : "Closed"}
          </span>
        )}
      </div>
      <div className="">
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 font-medium text-xs text-quinary cursor-pointer active:scale-95 transition-transform"
        >
          View All Opening Hours <MoveRight className="size-4" />
        </button>
      </div>
      {isOpen && (
        <PhoneHoursModal
          onClose={() => setIsOpen(false)}
          phone={phone}
          phoneHours={phoneHours}
        />
      )}
    </div>
  );
};

export default PhoneHoursToday;

type PhoneHoursTodayProps = {
  phone: NonNullable<CLINIC_INFO_QUERY_RESULT>["phone"];
  phoneHours: NonNullable<CLINIC_INFO_QUERY_RESULT>["phoneHours"];
};
