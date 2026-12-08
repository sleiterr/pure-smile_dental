"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import PhoneHoursModal from "./PhoneHoursModal";

import { isPhoneOpenNow } from "./utils";
import { CLINIC_INFO_QUERY_RESULT } from "@/sanity/types";

const PhoneHoursToday = ({ phoneHours }: PhoneHoursTodayProps) => {
  const [open, setOpen] = useState<boolean | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setOpen(isPhoneOpenNow(phoneHours));
  }, [phoneHours]);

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
        <button onClick={() => setIsOpen(true)}>View All Opening Hours</button>
      </div>
      {isOpen && <PhoneHoursModal onClose={() => setIsOpen(false)} />}
    </div>
  );
};

export default PhoneHoursToday;

type PhoneHoursTodayProps = {
  phoneHours: NonNullable<CLINIC_INFO_QUERY_RESULT>["phoneHours"];
};
