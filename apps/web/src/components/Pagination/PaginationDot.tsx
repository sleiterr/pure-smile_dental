"use client";

import { cn } from "@/libs/utils";

type PaginationDotProps = {
  page: number;
  isActive: boolean;
  onClick: (page: number) => void;
};

const PaginationDot = ({ page, isActive, onClick }: PaginationDotProps) => {
  return (
    <button
      type="button"
      onClick={() => onClick(page)}
      aria-label={`Go to page ${page}`}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "h-2.25 cursor-pointer rounded-full transition-[width,background-color] duration-180 ease-in-out",

        isActive
          ? "w-7 bg-dot-active"
          : "w-2.25 bg-dot-inactive hover:bg-dot-inactive-hover",
      )}
    ></button>
  );
};

export default PaginationDot;
