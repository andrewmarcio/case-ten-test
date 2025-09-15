import { Spinner } from "@components/icons";
import type React from "react";

const Container = ({
  children,
  isLoading,
  ...props
}: React.PropsWithChildren<
  React.ComponentProps<"article"> & { isLoading?: boolean }
>) => {
  return (
    <div className="w-fit h-fit relative overflow-hidden rounded-xl">
      {isLoading && (
        <div className="absolute flex w-full h-full items-center justify-center z-1 bg-[#ecf0f180]">
          <Spinner className="w-8 h-8" fill="#2c3e50" />
        </div>
      )}
      <article
        className="w-full h-fit p-2! rounded-xl shadow-md cursor-pointer bg-white relative"
        {...props}
      >
        {children}
      </article>
    </div>
  );
};

const Title = ({ text }: { text: string }) => {
  return <h4 className="text-1xl font-semibold text-[#2c3e50]">{text}</h4>;
};

export const Todo = {
  Container,
  Title,
};
