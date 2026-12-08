import { clsx } from "clsx";

const ClinicStatus = ({ accepting, text }: ClinicStatusProps) => {
  return (
    <div
      className={clsx(
        "flex items-center w-fit max-w-full ml-auto  gap-2.5",
        "rounded-full px-3.25 py-2.25",
        "mt-3.5 mb-5 mr-3.5",
        accepting
          ? "bg-status-bg-widget-open text-octonary"
          : "bg-status-bg-widget-closed text-nonary",
      )}
    >
      <span
        className={clsx(
          "size-2.5 shrink-0 rounded-full bg-current",
          accepting
            ? "shadow-[0_0_0_5px_rgba(103,122,100,0.15)]"
            : "shadow-[0_0_0_5px_rgba(166,77,46,0.16)]",
        )}
      />
      <span className="flex flex-col">
        <p className="font-normal text-[9px] uppercase leading-[1.1] tracking-[0.8px] opacity-70">
          Clinic Status
        </p>
        <p className="font-medium text-xs leading-[1.2]">{text}</p>
      </span>
    </div>
  );
};

export default ClinicStatus;

type ClinicStatusProps = {
  accepting: boolean;
  text: string;
};
