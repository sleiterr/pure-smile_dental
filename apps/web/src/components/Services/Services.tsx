import Eyebrow from "../ui/Eyebrow";
import SectionPage from "@/components/Section/Section";
import ServicesCard from "./ServicesCard";
import { ToothIcon } from "../icons/icons";
import Pagination from "../Pagination/Pagination";
import EmergencyBanner from "../EmergencyBanner/EmergencyBanner";

import type {
  EMERGENCY_BANNER_QUERY_RESULT,
  SERVICES_SECTION_QUERY_RESULT,
} from "@/sanity/types";
import type { getServicesData } from "@/sanity/fetchers";

const Services = ({
  data,
  section,
  emergencySection,
  callLabel,
}: ServicesSectionProps) => {
  return (
    <SectionPage
      classSection="relative bg-(image:--gradient-section)"
      className="flex-col w-full py-30"
    >
      <div className="flex flex-col items-center mb-10">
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
      <Pagination
        currentPage={data.currentPage}
        totalPages={data.totalPages}
        pageParam="servicesPage"
        controlsClassName="gap-10"
        controlsPosition="bottom"
      >
        <ServicesCard items={data.items} />
      </Pagination>
      {emergencySection && (
        <EmergencyBanner data={emergencySection} callLabel={callLabel} />
      )}
    </SectionPage>
  );
};

export default Services;

type ServicesSectionProps = {
  data: Awaited<ReturnType<typeof getServicesData>>;
  section: SERVICES_SECTION_QUERY_RESULT;
  emergencySection: EMERGENCY_BANNER_QUERY_RESULT;
  callLabel?: string | null;
};
