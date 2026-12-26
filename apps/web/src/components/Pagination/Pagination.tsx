"use client";

import PaginationControls from "../Pagination/PaginationControls";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import PaginationDot from "./PaginationDot";
import { cn } from "@/libs/utils";

const Pagination = ({
  currentPage,
  totalPages,
  pageParam,
  children,
  controlsClassName,
  controlsPosition = "sides",
}: PaginationProps) => {
  // Initialize router, pathname, and search params for pagination handling
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Function to update the current page in the URL query parameters
  const setCurrentPage = (page: number) => {
    if (page === currentPage) return;

    // Create a new URLSearchParams object based on the current search parameters
    const params = new URLSearchParams(searchParams.toString());

    // if statement to handle page number logic
    if (page <= 1) {
      params.delete(pageParam);
    } else {
      params.set(pageParam, String(page));
    }

    // constante to hold the query string for the updated URL
    // toString use for converting the URLSearchParams object to a query string
    const queryString = params.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, {
      scroll: false,
    });
  };

  //! Don't render pagination if there's only one page
  if (totalPages <= 1) return <>{children}</>;

  const dots = (
    <div className="flex justify-center gap-3">
      {Array.from({ length: totalPages }, (_, index) => {
        const page = index + 1;
        return (
          <PaginationDot
            key={page}
            page={page}
            isActive={page === currentPage}
            onClick={() => setCurrentPage(page)}
          />
        );
      })}
    </div>
  );

  if (controlsPosition === "bottom") {
    return (
      <>
        {children}
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
          containerClass={cn("mt-10", controlsClassName)}
        >
          {dots}
        </PaginationControls>
      </>
    );
  }

  return (
    <>
      <PaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        containerClass={controlsClassName}
      >
        {children}
      </PaginationControls>
      <div className="mt-10">{dots}</div>
    </>
  );
};

export default Pagination;

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  pageParam: string;
  children: React.ReactNode;
  controlsClassName?: string;
  controlsPosition?: "sides" | "bottom";
};
