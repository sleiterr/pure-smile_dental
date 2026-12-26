import Eyebrow from "../ui/Eyebrow";
import Pagination from "../Pagination/Pagination";
import TeamCard from "./TeamCard";
import SectionPage from "@/components/Section/Section";
import { UserIcon } from "../icons/icons";

import { getTeamListData } from "@/sanity/fetchers";
import { TEAM_SECTION_QUERY_RESULT } from "@/sanity/types";

const Team = ({ data, teamList }: TeamSectionProps) => {
  return (
    <SectionPage
      classSection="bg-(image:--gradient-section)"
      className="flex-col w-full"
    >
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
      <Pagination
        currentPage={teamList.currentPage}
        totalPages={teamList.totalPages}
        pageParam="teamPage"
        controlsClassName="gap-10"
        controlsPosition="bottom"
      >
        <ul className="mx-auto grid max-w-235 grid-cols-[minmax(0,300px)] justify-center gap-5 min-[621px]:grid-cols-[repeat(2,minmax(0,300px))] min-[980px]:grid-cols-[repeat(3,minmax(0,300px))]">
          {teamList.items.map((member) => (
            <TeamCard key={member._id} member={member} />
          ))}
        </ul>
      </Pagination>
    </SectionPage>
  );
};

export default Team;

type TeamSectionProps = {
  data: TEAM_SECTION_QUERY_RESULT;
  teamList: Awaited<ReturnType<typeof getTeamListData>>;
};
