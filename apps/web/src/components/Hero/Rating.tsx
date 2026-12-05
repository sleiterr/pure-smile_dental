import type { HOME_PAGE_QUERY_RESULT } from "@/sanity/types";

import {
  UserIcon,
  StarIcon,
  TrophyIcon,
  HealthyToothIcon,
} from "../icons/icons";

type RatingProps = {
  data: NonNullable<HOME_PAGE_QUERY_RESULT>["heroStatus"] | undefined;
};

const STAT_ICONS = {
  star: StarIcon,
  users: UserIcon,
  trophy: TrophyIcon,
  healthyTooth: HealthyToothIcon,
} as const;

const Rating = ({ data }: RatingProps) => {
  return (
    <div className="mt-22.5">
      <ul className="flex flex-wrap gap-8">
        {data?.map((item) => {
          // Pick the icon component by the key selected in Studio (null if none selected)
          const Icon = item.icon ? STAT_ICONS[item.icon] : null;

          return (
            <li key={item._key} className="flex items-center">
              <div className="flex items-center">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-icon-box">
                  {Icon && <Icon className="size-6 text-icon" />}
                </div>
                <div className="flex flex-col ml-2">
                  <p className="font-medium text-tertiary text-base">
                    {item.value}
                  </p>
                  <p className="font-medium text-xs">{item.label}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Rating;
