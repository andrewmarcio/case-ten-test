import { twMerge } from "tailwind-merge";

type textareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

const Textarea: React.FC<textareaProps> = ({ className, ...props }) => {
  return (
    <div className="flex flex-col">
      {props?.label && (
        <label className="text-[0.875rem] text-[#2c3e50] font-bold" htmlFor={props.id || 'textarea-id'}>
          {props.label}
        </label>
      )}
      <textarea
        className={twMerge(
          "flex flex-row w-full p-2! rounded-xl border border-[#95a5a680] bg-[#fff] transition focus:shadow-lg! focus:border-[#34495e]! overflow-hidden outline-none text-[#2c3e50]",
          className
        )}
        {...props}
        id={props.id || 'textarea-id'}
      />
    </div>
  );
};

export { Textarea };
