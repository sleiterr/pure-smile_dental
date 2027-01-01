import Image from "next/image";
import CardFeedbacks from "../Card/CardFeedbacks";
import { QuoteIcon } from "../icons/icons";

import { getFeedbacksSectionData } from "@/sanity/fetchers";

const FeedbacksCard = ({ data }: FeedbackCardProps) => {
  return (
    <CardFeedbacks className="flex flex-col items-start gap-6">
      <div className="flex flex-col gap-6">
        <div className="grid size-11 place-items-center rounded-full bg-hero-span-bg">
          <QuoteIcon className="h-3.75 w-5 text-black" />
        </div>
        <p className="font-normal text-duodenary text-base">{data?.text}</p>
      </div>
      <div className="flex items-center gap-3">
        {data.image?.asset?.url && (
          <div className="relative size-12 overflow-hidden rounded-full">
            <Image
              src={data.image.asset.url}
              alt={data.image.alt ?? data.author ?? ""}
              fill
              sizes="48px"
              className="object-cover object-top"
            />
          </div>
        )}
        <div>
          <p className="font-semibold text-tertiary text-lg">{data.author}</p>
          <p className="font-normal  text-tredenary text-sm">
            {data.authorLabel}
          </p>
        </div>
      </div>
    </CardFeedbacks>
  );
};

export default FeedbacksCard;

type FeedbackCardProps = {
  data: NonNullable<
    Awaited<ReturnType<typeof getFeedbacksSectionData>>
  >["items"][number];
};
