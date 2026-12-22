import { cn } from "../../libs/utils";

const CardChoose = ({ children, className }: CardChooseProps) => {
  return (
    <div
      className={cn(
        `flex flex-col items-start rounded-[18px] `,
        `bg-white w-full max-w-60 h-70.75 mx-auto`,
        `border border-card-choose-border shadow-card-choose`,
        className,
      )}
    >
      {children}
    </div>
  );
};

export default CardChoose;

type CardChooseProps = {
  children: React.ReactNode;
  className?: string;
};
