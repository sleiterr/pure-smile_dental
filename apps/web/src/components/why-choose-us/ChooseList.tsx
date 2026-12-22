import CardChoose from "./CardChoose";
import {
  PatientIcon,
  DentalCareIcon,
  PatientCareIcon,
  ProtectionIcon,
} from "../icons/icons";

const LIST_ICONS = {
  patient: PatientIcon,
  dentalCare: DentalCareIcon,
  patientCare: PatientCareIcon,
  protection: ProtectionIcon,
} as const;

import type { WHY_CHOOSE_US_QUERY_RESULT } from "@/sanity/types";

// Define the type for a single feature item from the query result
type Feature = NonNullable<
  NonNullable<WHY_CHOOSE_US_QUERY_RESULT>["features"]
>[number];

const ChooseList = ({ features }: ListProps) => {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {features.map((feature) => {
        const Icon = feature.icon ? LIST_ICONS[feature.icon] : null;
        return (
          <li key={feature._key}>
            <CardChoose className=" p-7">
              {Icon && (
                <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-icon-box mb-6.75">
                  {Icon && <Icon className="size-9 text-icon" />}
                </div>
              )}
              {feature.title && (
                <h4 className="font-semibold text-xl text-quinary pb-3">
                  {feature.title}
                </h4>
              )}
              {feature.description && (
                <p className="font-normal text-[15px]">{feature.description}</p>
              )}
            </CardChoose>
          </li>
        );
      })}
    </ul>
  );
};

export default ChooseList;

type ListProps = {
  features: Feature[];
};
