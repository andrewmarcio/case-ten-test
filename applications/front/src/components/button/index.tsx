import type { ColorVariants } from "types/variants";
import type React from "react";
import { twMerge } from "tailwind-merge";
import { tv } from "tailwind-variants";

type ButtonProps = React.ComponentProps<"button"> & {
  color?: ColorVariants;
  constrained?: boolean;
};

const buttonVariant = (className?: string) =>
  tv({
    base: twMerge(
      className,
      `w-full flex gap-3 justify-center items-center h-10 px-2 text border-2 rounded-[0.75rem] font-bold cursor-pointer transition`
    ),
    variants: {
      color: {
        base: "border-[#34495e] text-[#34495e] hover:bg-[#34495eB3] hover:border-solid hover:text-white focus:border-solid",
        info: "border-[#2980b9] text-[#2980b9] hover:bg-[#3498dbB3] hover:border-solid hover:text-white focus:border-solid",
        success:
          "border-[#2ecc71] text-[#27ae60] hover:bg-[#2ecc71B3] hover:border-solid hover:text-white focus:border-solid",
      },
      constrained: {
        true: "",
        false: "",
      },
      disabled: {
        true: "opacity-50 cursor-not-allowed pointer-events-none bg-gray-200 border-gray-300 text-gray-400 hover:bg-gray-200 hover:text-gray-400",
        false: "",
      },
    },
    compoundVariants: [
      {
        constrained: true,
        color: "base",
        class: "bg-[#34495e] border-[#34495e] text-white",
      },
      {
        constrained: true,
        color: "info",
        class: "bg-[#2980b9] border-[#2980b9] text-white",
      },
      {
        constrained: true,
        color: "success",
        class: "bg-[#2ecc71] border-[#2ecc71] text-white",
      },
    ],
    defaultVariants: {
      color: "base",
      constrained: false,
      disabled: false,
    },
  });

const Button = ({
  className,
  color,
  constrained,
  disabled,
  children,
  ...props
}: React.PropsWithChildren<ButtonProps>) => {
  return (
    <button
      className={buttonVariant(className)({
        color,
        constrained,
        disabled,
      })}
      role="button"
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export { Button };
