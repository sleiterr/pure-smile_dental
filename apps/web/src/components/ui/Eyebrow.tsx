// components/ui/Eyebrow.tsx
import clsx from "clsx";

type EyebrowProps = {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
};

const Eyebrow = ({ children, icon, className }: EyebrowProps) => {
  if (!children) return null;

  return (
    <div className={clsx("mb-6", className)}>
      <span
        className={clsx(
          "inline-flex items-center gap-2",
          "font-medium text-sm text-quinary",
          "bg-hero-span-bg py-2 px-3 rounded-full",
        )}
      >
        {icon}
        {children}
      </span>
    </div>
  );
};

export default Eyebrow;
