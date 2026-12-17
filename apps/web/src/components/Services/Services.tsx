import Eyebrow from "../ui/Eyebrow";
import SectionPage from "@/components/Section/Section";
import { ToothIcon } from "../icons/icons";

import {
  SERVICES_LIST_QUERY_RESULT,
  SERVICES_SECTION_QUERY_RESULT,
} from "@/sanity/types";

export type ServicesSectionProps = {
  data: SERVICES_LIST_QUERY_RESULT;
  section: SERVICES_SECTION_QUERY_RESULT;
};

const Services = ({ data, section }: ServicesSectionProps) => {
  return (
    <SectionPage classSection="bg-section-bg">
      <div className="flex flex-col items-center">
        {/* Eyebrow */}
        <Eyebrow icon={<ToothIcon className="text-icon w-5 h-5" />}>
          {section?.servicesSection?.servicesEyebrow}
        </Eyebrow>
        <div className="max-w-full w-160 mb-1.25">
          <h2 className="font-heading font-semibold text-tertiary text-5xl leading-[1.2] text-center ">
            {section?.servicesSection?.heading}{" "}
            <span className="text-quaternary">
              {section?.servicesSection?.headingAccent}
            </span>
          </h2>
        </div>
        <p className="font-normal text-base text-center w-175">
          {section?.servicesSection?.description}
        </p>
      </div>
    </SectionPage>
  );
};

export default Services;
