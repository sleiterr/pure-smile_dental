import { cn } from "../../libs/utils";

const Card = ({ children, className }: CardProps) => {
  return (
    <div
      className={cn(
        `grid grid-rows-[1fr_1fr] rounded-[20px] bg-white w-full max-w-81.25 h-110 mx-auto shadow-card`,
        className,
      )}
    >
      {children}
    </div>
  );
};

export default Card;

type CardProps = {
  children: React.ReactNode;
  className?: string;
};
