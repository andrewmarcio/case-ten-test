import type React from "react";

const SearchContainer = ({ children }: React.PropsWithChildren) => {
  return (
    <header className="flex flex-row items-center w-full h-[3rem] px-4!">
      {children}
    </header>
  );
};

export { SearchContainer };
