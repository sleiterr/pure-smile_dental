import clsx from "clsx";
import Card from "@/components/Card/Card";
import { CircleCheck } from "lucide-react";

import type { DENTAL_CARE_OPTIONS_QUERY_RESULT } from "@/sanity/types";
import { ArrowUpRight } from "lucide-react";

// Type for dental care options cards, NonNullable ensures the cards array is not null or undefined
type DentalCareOptions = NonNullable<
  NonNullable<DENTAL_CARE_OPTIONS_QUERY_RESULT>["dentalCareOptions"]
>;

const OptionsCard = ({ card }: { card: OptionCard }) => {
  return (
    <Card className="h-full min-h-120 w-full max-w-85.5 p-7.5 border border-card-border">
      <div className="border-b border-[#CACACA]">
        <div className="w-65.75 max-w-full">
          <h4 className="font-heading font-semibold text-2xl text-tertiary pb-4.5">
            {card.title}
          </h4>
          <p className="font-normal text-sm text-denary">{card.text}</p>
        </div>

        {card.link?.url && card.link.label && (
          <div className="py-5">
            <a
              href={card.link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                "inline-flex items-center gap-2 font-semibold text-quinary underline",
                "decoration-1 underline-offset-[3px] transition-[color,text-decoration-thickness] duration-220 hover:decoration-2",
              )}
            >
              {card.link.label}
              <ArrowUpRight size={16} />
            </a>
          </div>
        )}
      </div>
      {card.items && card.items.length > 0 && (
        <div className="mt-6">
          <h4 className="font-semibold text-[15px] text-tertiary pb-4">
            {card.listTitle}
          </h4>
          <ul className="flex flex-col gap-3.25">
            {card.items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CircleCheck className="text-icon size-4.25 shrink-0" />
                <p className="font-normal text-[13px] text-undenary">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
};

export default OptionsCard;

// Type for individual option card within the dental care options cards array
type OptionCard = NonNullable<DentalCareOptions["cards"]>[number];
