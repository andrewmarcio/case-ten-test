import type React from "react";
import { twMerge } from "tailwind-merge";

const Container = ({ children, className, ...props }: React.PropsWithChildren<React.ComponentProps<"main">>) => {
  return <main className={twMerge("flex w-dvw h-dvh", className)} {...props}>{children}</main>;
};

const Content = ({
  children,
  className,
  ...props
}: React.PropsWithChildren<React.ComponentProps<"section">>) => {
  return (
    <section className={twMerge("w-full h-full", className)} {...props}>
      {children}
    </section>
  );
};

export const Page = {
  Container,
  Content,
};
