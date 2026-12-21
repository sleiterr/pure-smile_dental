import SectionPage from "@/components/Section/Section";

import type { WHY_CHOOSE_US_QUERY_RESULT } from "@/sanity/types";

const WhyChooseUs = ({ data }: WhyChooseUsProps) => {
  // const imageUrl = data?.Image?.asset?.url;
  return (
    <SectionPage>
      <h2>{data?.heading}</h2>
    </SectionPage>
  );
};

export default WhyChooseUs;

type WhyChooseUsProps = {
  data: WHY_CHOOSE_US_QUERY_RESULT;
};
