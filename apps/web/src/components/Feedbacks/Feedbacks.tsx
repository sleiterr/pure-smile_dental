import SectionPage from "../Section/Section";
import FeedbacksCard from "./FeedbacksCard";
import Eyebrow from "../ui/Eyebrow";

import { MessageIcon } from "../icons/icons";
import type { getFeedbacksSectionData } from "@/sanity/fetchers";

const Feedbacks = ({ data }: FeedbacksProps) => {
  return (
    <SectionPage className="flex flex-col pt-95">
      <div className="flex flex-col items-center mb-10">
        {/* Eyebrow */}
        <Eyebrow icon={<MessageIcon className="text-icon w-5 h-5" />}>
          {data?.section.eyebrow}
        </Eyebrow>
        <div className="max-w-full w-182.5 mb-1.25">
          <h2 className="font-heading font-semibold text-tertiary text-5xl leading-[1.2] text-center ">
            {data?.section.heading}
            <span className="block text-quaternary">
              {data?.section.headingAccent}
            </span>
          </h2>
        </div>
        <p className="font-normal text-base text-center w-145">
          {data?.section.description}
        </p>
      </div>
      <ul className="grid gap-6 md:grid-cols-3">
        {data?.items.map((item) => (
          <li key={item._key}>
            <FeedbacksCard data={item} />
          </li>
        ))}
      </ul>
    </SectionPage>
  );
};

export default Feedbacks;

type FeedbacksProps = {
  data: Awaited<ReturnType<typeof getFeedbacksSectionData>>;
};
