import { memo } from "react";
import { twMerge } from "tailwind-merge";

type textareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

const Textarea: React.FC<textareaProps> = ({ className, ...props }) => {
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
          "flex flex-row w-full p-2! rounded-xl border border-[#95a5a680] bg-[#fff] transition focus:shadow-lg! focus:border-[#34495e]! overflow-hidden outline-none text-[#2c3e50]",
          className
        )}
        {...props}
        id={props.id || "textarea-id"}
      />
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
