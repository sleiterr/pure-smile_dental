import { CheckIcon } from "../icons/icons";

type ListProps = {
  aboutFeatures: string[];
};

const ExpectList = ({ aboutFeatures }: ListProps) => {
  // Calculate the number of rows needed for the grid
  const rows = Math.ceil(aboutFeatures.length / 2);

  return (
    <ul
      className="grid grid-flow-col gap-x-8 gap-y-4 grid-cols-1 sm:grid-cols-2"
      style={{ gridTemplateRows: `repeat(${rows}, auto)` }}
    >
      {aboutFeatures.map((item, index) => (
        <li key={index} className="flex items-center gap-2 font-normal text-sm">
          <CheckIcon className="w-5.75 h-5.75 shrink-0 text-icon" />
          {item}
        </li>
      ))}
    </ul>
  );
};

export default ExpectList;
