import { ChevronRight } from "lucide-react";
import { ArrowIcon } from "@/components/icons/icons";
import { cn } from "@/libs/utils";

const arrowButton = cn(
  "group relative grid size-11 place-items-center overflow-hidden rounded-full cursor-pointer",
  // Base look from Figma
  "border border-arrow-border bg-white",
  "transition-colors duration-200",
  // Hover: border picks up the accent colour
  "hover:border-quaternary",
  // Circle background effect (fills the button on hover)
  "before:absolute before:inset-0 before:rounded-full before:bg-quaternary/10",
  "before:scale-50 before:opacity-0 before:transition-all before:duration-200",
  "hover:before:scale-100 hover:before:opacity-100",
  // Active state effect
  "active:before:scale-125 active:before:bg-quaternary/20",
  // Disabled state
  "disabled:pointer-events-none disabled:opacity-40",
);

const PaginationControls = ({
  currentPage,
  totalPages,
  setCurrentPage,
  setDirection,
  rightIcon,
  leftIcon,
  buttonClass = "",
  containerClass = "",
  children,
}: PaginationProps) => {
  const prev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      setDirection?.(-1);
    }
  };

  const next = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      setDirection?.(1);
    }
  };

  return (
    <div
      className={cn("flex items-center justify-center gap-6", containerClass)}
    >
      <button
        className={`${arrowButton} ${buttonClass}`}
        onClick={prev}
        disabled={currentPage === 1}
        aria-label="Previous page"
      >
        {leftIcon || (
          <ArrowIcon
            width={18}
            height={14}
            className="relative text-septenary transition-transform duration-200 group-hover:-translate-x-0.5 group-active:scale-90"
          />
        )}
      </button>
      {children}
      <button
        className={`${arrowButton} ${buttonClass}`}
        onClick={next}
        disabled={currentPage === totalPages}
        aria-label="Next page"
      >
        {rightIcon || (
          <ArrowIcon
            width={18}
            height={14}
            className="relative text-septenary transition-transform duration-200 group-hover:translate-x-0.5 group-active:scale-90  rotate-180"
          />
        )}
      </button>
    </div>
  );
};

export default PaginationControls;

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  setCurrentPage: (page: number) => void;
  setDirection?: (direction: number) => void;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  containerClass?: string;
  children?: React.ReactNode;
  buttonClass?: string;
};
