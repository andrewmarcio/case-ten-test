import type { ColorVariants } from "types/variants";
import type React from "react";
import { twMerge } from "tailwind-merge";
import { tv } from "tailwind-variants";

type ButtonProps = React.ComponentProps<"button"> & {
  color?: ColorVariants;
};

const buttonVariant = (className?: string) =>
  tv({
    base: twMerge(
      className,
      `
        w-full flex gap-3 justify-center items-center h-10 px-2 text border-2 rounded-[0.75rem] font-bold cursor-pointer transition
    `
    ),
    variants: {
      color: {
        base: "border-[#34495e99] text-[#34495e] hover:bg-[#34495eB3] hover:border-solid hover:text-white focus:border-solid",
        info: "border-[#2980b999] text-[#2980b9] hover:bg-[#3498dbB3] hover:border-solid hover:text-white focus:border-solid",
        success:
          "border-[#2ecc7199] text-[#27ae60] hover:bg-[#2ecc71B3] hover:border-solid hover:text-white focus:border-solid",
      },
    },
    defaultVariants: {
      color: "base",
    },
  });

const Button = ({
  className,
  color,
  children,
  ...props
}: React.PropsWithChildren<ButtonProps>) => {
  return (
    <button
      className={buttonVariant(className)({
        color,
      })}
      role="button"
      {...props}
    >
      {children}
    </button>
  );
};

export { Button };
