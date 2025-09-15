import type { ColorVariants } from "types/variants";
import type React from "react";
import { twMerge } from "tailwind-merge";
import { tv } from "tailwind-variants";

type StepColumnContainerProps = React.ComponentProps<"div"> & {
  variant?: ColorVariants;
};

const stepContainerVariant = (className?: string) =>
  tv({
    base: twMerge(
      "flex flex-col max-w-[21rem] md:max-w-[25.75rem] w-100 min-h-full shadow-xl/20 rounded-lg bg-[#fff] overflow-hidden rounded-[1.25rem]",
      className
    ),
    variants: {
      variant: {
        base: "bg-[#2c3e5080]",
        info: "bg-[#3498db80]",
        success: "bg-[#1abc9c80]",
      },
    },
    defaultVariants: {
      variant: "base"
    }
  });

const Container = ({
  className,
  variant,
  children,
}: React.PropsWithChildren<StepColumnContainerProps>) => {
  return (
    <div
      className={stepContainerVariant(className)({
        variant,
      })}
    >
      {children}
    </div>
  );
};

const Header = ({ children }: React.PropsWithChildren) => {
  return (
    <div className="flex p-2! justify-start text-lg font-bold rounded-t-lg text-[#222f3e]">
      {children}
    </div>
  );
};

const Content = ({ children, ...props }: React.PropsWithChildren<React.ComponentProps<'div'>>) => {
  return (
    <div className="flex flex-col flex-1 gap-2 p-2! overflow-y-auto no-scrollbar" {...props}>
      {children}
    </div>
  );
};

export const StepColumn = {
  Container,
  Content,
  Header,
};
