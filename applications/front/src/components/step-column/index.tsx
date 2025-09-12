import type React from "react";
import { twMerge } from "tailwind-merge";

const Container = ({ className, children }: React.PropsWithChildren<React.ComponentProps<'div'>>) => {
  return (
    <div className={twMerge(
        "flex flex-col max-w-[21rem] md:max-w-[25.75rem] w-100 min-h-full shadow-sm rounded-lg bg-[#fff] overflow-hidden", 
        className
    )}>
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

const Content = ({ children }: React.PropsWithChildren) => {
  return (
    <div className="flex flex-col flex-1 gap-2 p-2! overflow-y-auto no-scrollbar">
      {children}
    </div>
  );
};

export const StepColumn = {
  Container,
  Content,
  Header,
};
