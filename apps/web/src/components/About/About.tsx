import Image from "next/image";
import SectionPage from "@/components/Section/Section";
import Eyebrow from "../ui/Eyebrow";
import { VerifiedIcon } from "../icons/icons";
import ExpectList from "./ExpectList";

import type { ABOUT_SECTION_QUERY_RESULT } from "@/sanity/types";

export type AboutSectionProps = {
  data: ABOUT_SECTION_QUERY_RESULT;
};

const About = ({ data }: AboutSectionProps) => {
  const imageUrl = data?.aboutImage?.asset?.url;
  // paragraf split into array of paragraphs
  const paragraf = data?.aboutText?.split(/\n\s*\n/).filter(Boolean) ?? [];

  return (
    <SectionPage id="about" className="grid grid-cols-[1fr_1fr] gap-12 py-56">
      {imageUrl && (
        <div className="relative mt-16 w-full max-w-155 aspect-620/560">
          <Image
            src={imageUrl}
            alt="About Image"
            fill
            sizes="(max-width: 620px) 100vw, 620px"
            className="rounded-xl object-cover"
          />
        </div>
      )}
      <div className="flex flex-col w-116.25">
        {/* Eyebrow */}
        <Eyebrow icon={<VerifiedIcon className="text-icon w-5 h-5" />}>
          {data?.aboutEyebrow}
        </Eyebrow>
        <div className="">
          <h2 className="font-heading font-semibold text-5xl text-tertiary mb-4">
            {data?.aboutTitle}
          </h2>
          <div className="space-y-4">
            {paragraf.map((p, i) => (
              <p key={i} className="font-normal text-base">
                {p}
              </p>
            ))}
          </div>
        </div>
        <div className="mt-4 pt-7 border-t border-line">
          <h4 className="font-heading font-semibold text-xl text-quinary pb-4">
            {data?.aboutListTitle}
          </h4>
          <ExpectList aboutFeatures={data?.aboutFeatures ?? []} />
        </div>
      </div>
    </SectionPage>
  );
};

export default About;
