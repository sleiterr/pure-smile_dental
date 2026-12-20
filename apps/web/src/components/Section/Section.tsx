import React from "react";
import clsx from "clsx";
import { cn } from "../../libs/utils";

const SectionPage = ({
  children,
  className,
  classSection,
  id,
}: SectionPageProps) => {
  return (
    <section
      className={cn(
        "flex items-center justify-center",
        "relative",
        classSection,
      )}
      id={id}
    >
      <div
        className={cn(
          "flex items-center",
          "px-4 py-24 mx-auto md:max-w-7xl",
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
};

export default SectionPage;

type SectionPageProps = React.PropsWithChildren<{
  classSection?: string;
  className?: string;
  id?: string;
}>;
