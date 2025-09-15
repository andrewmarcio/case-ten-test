import { twMerge } from "tailwind-merge";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  Icon?: React.ReactElement;
};

export const Input: React.FC<InputProps> = ({ className, ...props }) => {
  return (
    <div
      className={twMerge(
        "flex flex-row w-full h-[2.25rem] border rounded-xl border-[#95a5a6] bg-[#fff] transition has-[input:focus]:border-[#34495e]! overflow-hidden",
        className
      )}
    >
      {props.Icon && <div className="flex justify-center items-center p-1!">{props.Icon}</div>}
      <input
        type="text"
        className={"w-full h-full p-2! outline-none text-[#2c3e50]"}
        {...props}
      />
    </div>
  );
};
