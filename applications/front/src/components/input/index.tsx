import { twMerge } from "tailwind-merge";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  icon?: React.ReactElement;
  label?: string;
};

export const Input: React.FC<InputProps> = ({ className, ...props }) => {
  return (
    <div className="flex flex-col">
      {props?.label && (
        <label className="text-[0.875rem] text-[#2c3e50] font-bold" htmlFor={props.id || 'input-text-id'}>{props.label}</label>
      )}
      <div
        className={twMerge(
          "flex flex-row w-full h-[2.25rem] border rounded-xl border-[#95a5a680] bg-[#fff] transition has-[input:focus]:shadow-md! has-[input:focus]:border-[#34495e]! overflow-hidden",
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
          className={"w-full h-full p-2! outline-none text-[#2c3e50]"}
          {...props}
          id={props.id || 'input-text-id'}
        />
      </div>
    </div>
  );
};
