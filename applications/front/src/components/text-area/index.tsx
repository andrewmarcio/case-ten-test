import { memo, useMemo } from "react";
import { twMerge } from "tailwind-merge";

type textareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

const Textarea: React.FC<textareaProps> = ({ className, error, ...props }) => {
  const hasError = useMemo(() => !!error, [error]);
  
  return (
    <div className="flex flex-col">
      {props?.label && (
        <label
          className="text-[0.875rem] text-[#2c3e50] font-bold"
          htmlFor={props.id || "textarea-id"}
        >
          {props.label}
        </label>
      )}
      <textarea
        className={twMerge(
          "flex flex-row w-full p-2! rounded-xl border transition overflow-hidden outline-none",
          hasError 
            ? "border-red-500 bg-red-50 text-red-700 focus:shadow-lg! focus:border-red-600!" 
            : "border-[#95a5a680] bg-[#fff] text-[#2c3e50] focus:shadow-lg! focus:border-[#34495e]!",
          className
        )}
        {...props}
        id={props.id || "textarea-id"}
      />
      {hasError && (
        <span className="text-red-500 text-sm mt-1 px-1">
          {error}
        </span>
      )}
    </div>
  );
};

const TextareaSkeleton = memo(() => (
  <div className="flex flex-col w-full gap-[0.125rem]">
    <div className="h-5 w-24 mb-2 rounded-xl bg-gray-200 animate-pulse" /> {/* label skeleton */}
    <div className="w-full h-35 rounded-xl bg-gray-200 animate-pulse" /> {/* textarea skeleton */}
  </div>
));

export { Textarea, TextareaSkeleton };
