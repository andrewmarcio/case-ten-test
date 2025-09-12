import type React from "react";

const Badge = ({ children }: React.PropsWithChildren) => {
  return (
    <div className="flex justify-center items-center w-8 rounded-xl bg-white p-1 text-sm">
      {children}
    </div>
  );
};

export { Badge };
