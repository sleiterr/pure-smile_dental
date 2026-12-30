import Eyebrow from "../ui/Eyebrow";
import { CircleCheck } from "lucide-react";
import SectionPage from "@/components/Section/Section";
import OptionsCard from "./OptionsCard";
import DentalAnxietyBanner from "@/components/DentalAnxietyBanner/DentalAnxietyBanner";

import {
  DENTAL_CARE_OPTIONS_QUERY_RESULT,
  DENTAL_ANXIETY_BANNER_QUERY_RESULT,
} from "@/sanity/types";

const DentalCareOptions = ({
  data,
  dentalAnxietyBanner,
}: DentalCareOptionsProps) => {
  return (
    <SectionPage
      classSection="bg-surface-soft"
      className="flex-col w-full pb-0"
    >
      <div className="flex flex-col items-center mb-10">
        {/* Eyebrow */}
        <Eyebrow icon={<CircleCheck className="text-icon w-5 h-5" />}>
          {data?.dentalCareOptions?.optionsEyebrow}
        </Eyebrow>
        <div className="max-w-full w-182.5 mb-1.25">
          <h2 className="font-heading font-semibold text-tertiary text-5xl leading-[1.2] text-center ">
            {data?.dentalCareOptions?.heading}
            <span className="block text-quaternary">
              {data?.dentalCareOptions?.headingAccent}
            </span>
          </h2>
        </div>
        <p className="font-normal text-base text-center w-145">
          {data?.dentalCareOptions?.description}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-9">
        {data?.dentalCareOptions?.cards?.map((card) => (
          <OptionsCard key={card._key} card={card} />
        ))}
      </div>
      {dentalAnxietyBanner && (
        <DentalAnxietyBanner data={dentalAnxietyBanner} />
      )}
    </SectionPage>
  );
};

export default DentalCareOptions;

type DentalCareOptionsProps = {
  data: DENTAL_CARE_OPTIONS_QUERY_RESULT;
  dentalAnxietyBanner: DENTAL_ANXIETY_BANNER_QUERY_RESULT;
};
