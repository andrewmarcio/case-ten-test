import { Button, Dialog, Input, Textarea, type DialogRef } from "@components";
import React, { useImperativeHandle, useRef, useState } from "react";
import { FormProvider, useFormContext } from "react-hook-form";
import { useCreateTasksController } from "./controller";
import { CheckList } from "@components/icons";
import type { Steps } from "types/steps";

export type TaskModalRef = DialogRef & {
  getStep(): Steps;
  setStep(step: Steps): void;
};

type TaskModalProps = {
  title?: string;
  ref?: React.Ref<TaskModalRef>;
};

const Container = ({
  children,
  ref,
  ...props
}: React.PropsWithChildren<TaskModalProps>) => {
  const dialogRef = useRef<DialogRef>(null);
  const [step, setStep] = useState<Steps>("created");

  useImperativeHandle(
    ref,
    () => ({
      show: () => {
        dialogRef.current?.show();
      },
      close: () => {
        dialogRef.current?.close();
      },
      getStep: () => {
        return step;
      },
      setStep: (step: Steps) => {
        setStep(step);
      },
    }),
    [step]
  );

  return (
    <Dialog
      ref={dialogRef}
      header={
        <div className="flex flex-row gap-2 items-center">
          <CheckList className="w-[1.5rem] max-h-[1.5rem]" />
          {props?.title && <h4 className="text-[#2c3e50]">{props.title}</h4>}
        </div>
      }
    >
      {children}
    </Dialog>
  );
};

const BaseContainer = () => {
  const methods = useFormContext();
  return (
    <div className="flex flex-col gap-4 pt-4!">
      <Input
        {...methods?.register("title")}
        label="Title"
        placeholder="task title"
      />
      <Textarea
        {...methods?.register("description")}
        label="Description"
        rows={10}
      />
    </div>
  );
};

const DetailContainer = (props: TaskModalProps) => {
  return (
    <Container {...props}>
      <BaseContainer />
    </Container>
  );
};

const CreateContainer = (props: TaskModalProps) => {
  const { methods, onSubmit } = useCreateTasksController({
    modalRef: props.ref as React.RefObject<TaskModalRef>,
  });

  return (
    <Container {...props}>
      <FormProvider {...methods}>
        <BaseContainer />
        <footer className="flex items-end mt-2!">
          <Button
            color="success"
            type="submit"
            onClick={methods.handleSubmit(onSubmit)}
          >
            Save
          </Button>
        </footer>
      </FormProvider>
    </Container>
  );
};

const UpdateContainer = (props: TaskModalProps) => {
  return (
    <Container {...props}>
      <BaseContainer />
    </Container>
  );
};

export const TaskModal = {
  Detail: DetailContainer,
  Create: CreateContainer,
  Update: UpdateContainer,
};
