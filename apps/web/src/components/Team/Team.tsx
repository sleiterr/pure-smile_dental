import Eyebrow from "../ui/Eyebrow";
import SectionPage from "@/components/Section/Section";
import { TEAM_SECTION_QUERY_RESULT } from "@/sanity/types";

import { UserIcon } from "../icons/icons";

const Team = ({ data }: TeamSectionProps) => {
  return (
    <SectionPage classSection="bg-(image:--gradient-section)">
      <div className="flex flex-col items-center mb-10">
        {/* Eyebrow */}
        <Eyebrow icon={<UserIcon className="text-icon w-5 h-5" />}>
          {data?.team?.teamEyebrow}
        </Eyebrow>
        <div className="max-w-full w-182.5 mb-1.25">
          <h2 className="font-heading font-semibold text-tertiary text-5xl leading-[1.2] text-center ">
            {data?.team?.heading}
            <span className="block text-quaternary">
              {data?.team?.headingAccent}
            </span>
          </h2>
        </div>
        <p className="font-normal text-base text-center w-175">
          {data?.team?.description}
        </p>
      </div>
    </SectionPage>
  );
};

export default Team;

type TeamSectionProps = {
  data: TEAM_SECTION_QUERY_RESULT;
};
