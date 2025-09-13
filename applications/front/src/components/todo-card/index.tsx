import type React from "react";

const Container = ({ children, ...props }: React.PropsWithChildren<React.ComponentProps<'article'>>) => {
  return (
    <article className="w-full h-fit p-2! rounded-xl shadow-md cursor-pointer bg-white" {...props}>
      {children}
    </article>
  );
};

const Title = ({ text }: { text: string }) => {
  return <h4 className="text-1xl font-semibold text-[#2c3e50]">{text}</h4>;
};

export const Todo = {
  Container,
  Title,
};
