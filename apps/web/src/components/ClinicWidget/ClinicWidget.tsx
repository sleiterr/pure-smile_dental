import { clsx } from "clsx";
import ClinicStatus from "./ClinicStatus";
import ContactInfo from "./ContactInfo";
import OpeningHours from "./OpeningHours";
import PhoneHoursToday from "./PhoneHoursToday";

import type { CLINIC_INFO_QUERY_RESULT } from "@/sanity/types";

type Props = { clinic: NonNullable<CLINIC_INFO_QUERY_RESULT> };

const ClinicWidget = ({ clinic }: Props) => {
  const statusText = clinic.acceptingPatients
    ? clinic.statusOpenText
    : clinic.statusClosedText;

  return (
    <aside
      aria-label="Contact and opening hours"
      className={clsx(
        "absolute right-18 -bottom-42.5 z-5 min-h-100 w-[min(740px,66%)]",
        "grid grid-cols-[1fr_1.1fr] overflow-hidden",
        "rounded-3xl border border-border-widget bg-white",
        "shadow-widget backdrop-blur-[18px]",
      )}
    >
      {/* Contact Info Section */}
      <div className="bg-contact-info p-8 flex flex-col justify-between">
        <ContactInfo clinic={clinic} />
      </div>
      <div className="p-8">
        {clinic.acceptingPatients !== null && statusText && (
          <ClinicStatus
            accepting={clinic.acceptingPatients}
            text={statusText}
          />
        )}
        <OpeningHours clinic={clinic.openingHours} />
        <PhoneHoursToday clinic={clinic.phone} />
      </div>
    </aside>
  );
};

export default ClinicWidget;
