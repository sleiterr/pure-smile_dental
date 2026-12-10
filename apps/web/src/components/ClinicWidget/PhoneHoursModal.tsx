import { Modal } from "@/components/Modal/Modal";

import { DAY_KEYS, DAY_LABELS, formatPhone } from "./utils";
import type { CLINIC_INFO_QUERY_RESULT } from "@/sanity/types";
import { clsx } from "clsx";
import CtaPrimary from "../Button/CtaPrimary";

const PhoneHoursModal = ({
  onClose,
  phone,
  phoneHours,
}: ModalNewEventProps) => {
  // Get today's day key to highlight today's phone hours in the modal
  const today = DAY_KEYS[new Date().getDay()];

  return (
    <Modal show={true} onClose={onClose}>
      <div className="flex items-center justify-between mb-4">
        <div className="shrink-0 flex flex-col">
          <span className="font-normal text-[11px] uppercase">Contact Us</span>
          <h4 className="font-heading font-bold text-3xl text-quinary ">
            Phone Hours
          </h4>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex size-10.5 shrink-0 cursor-pointer items-center justify-center rounded-full bg-icon-close"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-modal-icon-close w-6 h-6 hover:text-stone-700 transition-colors duration-300"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div className="mb-6">
        {phone && (
          <p className="font-normal text-base">
            Call{" "}
            <span className="font-semibold text-base">
              {formatPhone(phone)}
            </span>{" "}
            during the hours listed below.
          </p>
        )}
        <div className="w-20 h-1 bg-border-card rounded-full mt-2" />
      </div>
      <ul className="mb-6.5">
        {phoneHours?.map((item) => {
          const isToday = item.day === today;
          return (
            <li
              key={item._key}
              className={clsx(
                "flex items-center justify-between rounded-[10px] px-3 py-3.5 text-sm border-b border-hours-border",
                isToday && "bg-mint-soft",
              )}
            >
              <span className="flex items-center gap-2">
                <span className="font-normal text-sm">
                  {item.day ? DAY_LABELS[item.day] : ""}
                </span>
                {isToday && (
                  <span className="font-normal text-[9px] uppercase text-secondary rounded-full bg-is-today px-1.75 py-0.75">
                    Today
                  </span>
                )}
              </span>
              <span className="font-semibold text-[15px] text-tertiary">
                {item.open && item.close
                  ? `${item.open} - ${item.close}`
                  : "Closed"}
              </span>
            </li>
          );
        })}
      </ul>
      {phone && (
        <CtaPrimary
          href={`tel:${phone}`}
          className="font-semibold! py-3.25!"
          wrapperClassName="w-full"
        >
          Call {formatPhone(phone)}
        </CtaPrimary>
      )}
    </Modal>
  );
};

export default PhoneHoursModal;

type ModalNewEventProps = {
  onClose: () => void;
  phone: NonNullable<CLINIC_INFO_QUERY_RESULT>["phone"];
  phoneHours: NonNullable<CLINIC_INFO_QUERY_RESULT>["phoneHours"];
};
