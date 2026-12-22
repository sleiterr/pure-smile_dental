import Image from "next/image";
import SectionPage from "@/components/Section/Section";
import ChooseList from "./ChooseList";

import Eyebrow from "../ui/Eyebrow";
import { VerifiedIcon } from "../icons/icons";

import type { WHY_CHOOSE_US_QUERY_RESULT } from "@/sanity/types";

const WhyChooseUs = ({ data }: WhyChooseUsProps) => {
  const imageUrl = data?.image?.asset?.url;

  return (
    <SectionPage id="choose-us" className="flex-col py-56">
      <div className="flex flex-col items-center">
        <Eyebrow icon={<VerifiedIcon className="text-icon w-5 h-5" />}>
          {data?.eyebrow}
        </Eyebrow>
        <div className="w-full max-w-240 text-center">
          <h2 className="font-heading font-semibold text-5xl text-tertiary text-balance mb-4">
            {data?.heading}
          </h2>
          <p className="font-normal text-base text-center max-w-172 mx-auto w-full">
            {data?.text}
          </p>
        </div>
      </div>
      <div className="grid w-full grid-cols-1 items-center justify-center gap-13.5 md:grid-cols-2 mt-16">
        {imageUrl && (
          <div className="relative w-full aspect-620/560">
            <Image
              src={imageUrl}
              alt="Why choose us"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-xl object-cover"
            />
          </div>
        )}
        <div className="">
          <ChooseList features={data?.features ?? []} />
        </div>
      </div>
    </SectionPage>
  );
};

export default WhyChooseUs;

type WhyChooseUsProps = {
  data: WHY_CHOOSE_US_QUERY_RESULT;
};
