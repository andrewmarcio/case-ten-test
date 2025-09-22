import { memo, useMemo } from "react";
import { twMerge } from "tailwind-merge";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactElement;
  label?: string;
  error?: string;
};

const Input = ({ className, error, ...props }: InputProps) => {
  const hasError = useMemo(() => !!error, [error]);
  
  return (
    <div className="flex flex-col">
      {props?.label && (
        <label
          className="text-[0.875rem] text-[#2c3e50] font-bold"
          htmlFor={props.id || "input-text-id"}
        >
          {props.label}
        </label>
      )}
      <div
        className={twMerge(
          "flex flex-row w-full h-[2.25rem] border rounded-xl transition has-[input:focus]:shadow-md! overflow-hidden",
          hasError 
            ? "border-red-500 bg-red-50 has-[input:focus]:border-red-600!" 
            : "border-[#95a5a680] bg-[#fff] has-[input:focus]:border-[#34495e]!",
          className
        )}
      >
        {props.icon && (
          <div className="flex justify-center items-center p-1!">
            {props.icon}
          </div>
        )}
        <input
          type="text"
          className={twMerge(
            "w-full h-full p-2! outline-none",
            hasError ? "text-red-700" : "text-[#2c3e50]"
          )}
          {...props}
          id={props.id || "input-text-id"}
        />
      </div>
      {hasError && (
        <span className="text-red-500 text-sm mt-1 px-1">
          {error}
        </span>
      )}
    </div>
  );
};

const InputSkeleton = memo(() => (
  <div className="flex flex-col w-full gap-[0.125rem]">
    <div className="h-[1.25rem] w-24 mb-2 bg-gray-200 rounded-xl animate-pulse" />{" "}
    {/* label skeleton */}
    <div className="flex flex-row w-full h-[2.25rem] rounded-xl border-[#95a5a680] bg-[#fff] overflow-hidden">
      <div className="flex items-center justify-center w-8 h-full bg-gray-200 animate-pulse" />{" "}
      {/* icon skeleton */}
      <div className="flex-1 h-full bg-gray-200 animate-pulse" />{" "}
      {/* input skeleton */}
    </div>
  </div>
));

export { Input, InputSkeleton };
