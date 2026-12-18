import Link from "next/link";
import Image from "next/image";
import CardServices from "../Card/Card";
import { SERVICES_LIST_QUERY_RESULT } from "@/sanity/types";

type ServicesCardProps = {
  items: SERVICES_LIST_QUERY_RESULT["items"];
};

const ServicesCard = ({ items }: ServicesCardProps) => {
  return (
    <ul className="grid gap-7 md:grid-cols-3">
      {items.map((item) => (
        <li key={item._id}>
          <CardServices className="max-w-105 h-110">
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
            <div className="px-6.5 py-6">
              <h4 className="font-semibold text-quinary text-xl pb-3">
                {item.title}
              </h4>
              <p className="font-normal text-base w-68">{item.excerpt}</p>
            </div>
          </CardServices>
        </li>
      ))}
    </ul>
  );
};

export default ServicesCard;
