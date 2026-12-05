import Image from "next/image";
import SectionPage from "@/components/Section/Section";
import Eyebrow from "../ui/Eyebrow";
import { VerifiedIcon } from "../icons/icons";

import { Sparkles } from "lucide-react";

import type { ABOUT_SECTION_QUERY_RESULT } from "@/sanity/types";

export type AboutSectionProps = {
  data: ABOUT_SECTION_QUERY_RESULT;
};

const About = ({ data }: AboutSectionProps) => {
  const imageUrl = data?.aboutImage?.asset?.url;

  return (
    <SectionPage id="about" className="grid grid-cols-2 gap-6 py-56!">
      {imageUrl && (
        <div className="mt-6">
          <Image
            src={imageUrl}
            alt="About Image"
            width={600}
            height={400}
            className="rounded-xl"
          />
        </div>
      )}
      <div className="">
        {/* Eyebrow */}
        <Eyebrow icon={<VerifiedIcon className="text-icon w-5 h-5" />}>
          {data?.aboutEyebrow}
        </Eyebrow>
        <h2 className="text-3xl font-bold mb-4">{data?.aboutTitle}</h2>
        <p className="text-lg">{data?.aboutText}</p>
      </div>
    </SectionPage>
  );
};

export default About;
