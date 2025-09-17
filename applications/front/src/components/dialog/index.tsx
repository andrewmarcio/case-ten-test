import { Close } from "@components/icons";
import React, { useCallback, useImperativeHandle, useRef } from "react";

type DialogRef = {
  show(): void;
  close(): void;
};

type DialogProps = Omit<React.ComponentProps<"dialog">, "ref"> & {
  header?: React.ReactElement;
  ref?: React.Ref<DialogRef>;
  onClose?: () => void;
};

const Dialog = ({
  ref,
  children,
  ...props
}: React.PropsWithChildren<DialogProps>) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const handleOpen = useCallback(() => {
    dialogRef.current?.showModal();
  }, []);

  const handleClose = useCallback(() => {
    dialogRef.current?.close();
    props.onClose?.();
  }, [props]);

  useImperativeHandle(
    ref,
    () => ({
      show: handleOpen,
      close: handleClose,
    }),
    [handleClose, handleOpen]
  );

  return (
    <dialog
      ref={dialogRef}
      open={props.open}
      id="task-dialog"
      className="w-full h-full max-w-full max-h-full bg-transparent backdrop:bg-[#34495e80] transition absolute"
      role="dialog"
    >
      <div className="flex flex-1 item-center justify-center h-full">
        <div className="w-[90%] md:max-w-[35rem] min-h-[15rem]! p-2! shadow-xl bg-white rounded-xl m-auto! mt-[50%]">
          <div className="flex flex-row items-center justify-between">
            <div className="font-bold">{props?.header}</div>
            <button
              role="button"
              type="button"
              className="flex justify-center items-center w-[2rem] h-[2rem] cursor-pointer"
              onClick={handleClose}
            >
              <Close className="w-[1.5rem] max-h-[1.5rem]" />
            </button>
          </div>
          {children}
        </div>
      </div>
    </dialog>
  );
};

export { Dialog, type DialogRef };
