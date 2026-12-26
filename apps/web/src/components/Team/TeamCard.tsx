import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { ArrowUpRight } from "lucide-react";
import CardServices from "../Card/Card";

import { TEAM_LIST_QUERY_RESULT } from "@/sanity/types";

type TeamCardProps = {
  member: TEAM_LIST_QUERY_RESULT[number];
};

const TeamCard = ({ member }: TeamCardProps) => {
  return (
    <div>
      <Link
        href={`/team/${member.slug}`}
        aria-label={`Read more about ${member.name}`}
        className="group block h-full rounded-[20px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-quaternary"
      >
        <CardServices className="h-auto max-w-75 grid-rows-[auto_1fr] ring-1 ring-[#e1d8ce] shadow-team-card!">
          {member.image?.asset?.url && (
            <div className="relative aspect-300/380 w-full overflow-hidden rounded-t-[20px]">
              <Image
                src={member.image.asset.url}
                alt={member.image.alt ?? member.name ?? ""}
                fill
                sizes="300px"
                className="object-cover object-top"
              />
            </div>
          )}
          <div className="relative grid min-h-24 content-center gap-1 px-9 py-4 text-center">
            <h4
              className={clsx(
                "font-semibold text-quinary text-xl pb-1 underline",
                "decoration-transparent underline-offset-3 decoration-2 transition-colors duration-200 group-hover:decoration-quinary",
              )}
            >
              {member.name}
            </h4>
            <p className="text-sm text-septenary">{member.role}</p>
            <ArrowUpRight
              aria-hidden="true"
              className="absolute top-1/2 right-4 size-5 -translate-y-1/2 text-quinary"
            />
          </div>
        </CardServices>
      </Link>
    </div>
  );
};

export default TeamCard;
