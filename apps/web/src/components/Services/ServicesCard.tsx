import Image from "next/image";
import CardServices from "../Card/Card";
import CtaPrimary from "../Button/CtaPrimary";
import { ArrowRight } from "lucide-react";

import { SERVICES_LIST_QUERY_RESULT } from "@/sanity/types";

type ServicesCardProps = {
  items: SERVICES_LIST_QUERY_RESULT["items"];
};

const ServicesCard = ({ items }: ServicesCardProps) => {
  return (
    <ul className="grid gap-7 md:grid-cols-3">
      {items.map((item) => (
        <li key={item._id}>
          <CardServices className="max-w-105 h-full min-h-110 grid-rows-[auto_1fr]">
            {item.cardImage?.asset?.url && (
              <div className="relative h-65 w-full overflow-hidden rounded-t-[20px]">
                <Image
                  src={item.cardImage.asset.url}
                  alt={item.cardImage.alt ?? item.title ?? ""}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex flex-col gap-6 justify-between px-6.5 py-6">
              <div className="">
                <h4 className="font-semibold text-quinary text-xl pb-3">
                  {item.title}
                </h4>
                <p className="font-normal text-base w-68">{item.excerpt}</p>
              </div>
              {item.slug && (
                <CtaPrimary
                  href={`/services/${item.slug}`}
                  variant="text"
                  className="text-[14px] text-quinary"
                >
                  Learn more
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </CtaPrimary>
              )}
            </div>
          </CardServices>
        </li>
      ))}
    </ul>
  );
};

export default ServicesCard;
