import { Button, Dialog, Input, Textarea, type DialogRef } from "@components";
import { Check, CheckList, Edit } from "@components/icons";
import React, { useImperativeHandle, useRef, useState } from "react";
import { FormProvider, useForm, useFormContext } from "react-hook-form";
import type { Steps } from "types/steps";
import {
  type ICreateTaskControllerProps,
  type ICreateTaskControllerReturn,
} from "./controller";

export type TaskModalRef = DialogRef & {
  getStep(): Steps;
  setStep(step: Steps): void;
};

type TaskModalProps = {
  title?: string;
  step?: Steps; // Adicionamos para poder renderizar botão de finalizar
  onFinishTask?: () => void; // callback para finalizar task
  ref?: React.Ref<TaskModalRef>;
};

type CreateTaskModalProps = TaskModalProps & {
  controller: (
    props: ICreateTaskControllerProps
  ) => ICreateTaskControllerReturn;
};

const Container = ({
  children,
  ref,
  ...props
}: React.PropsWithChildren<TaskModalProps>) => {
  const dialogRef = useRef<DialogRef>(null);
  const [step, setStep] = useState<Steps>(props.step ?? "created");

  useImperativeHandle(
    ref,
    () => ({
      show: () => dialogRef.current?.show(),
      close: () => dialogRef.current?.close(),
      getStep: () => step,
      setStep: (newStep: Steps) => setStep(newStep),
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

const BaseContainer = ({ isEditing }: { isEditing?: boolean }) => {
  const methods = useFormContext();
  return (
    <div className="flex flex-col gap-4 pt-4!">
      <Input
        {...methods?.register("title")}
        label="Title"
        placeholder="task title"
        disabled={!isEditing}
      />
      <Textarea
        {...methods?.register("description")}
        label="Description"
        rows={10}
        disabled={!isEditing}
      />
    </div>
  );
};

const UpdateContainer = (props: TaskModalProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const methods = useForm();

  return (
    <Container {...props}>
      <FormProvider {...methods}>
        <div className="flex flex-col gap-4">
          <BaseContainer isEditing={isEditing} />
          <footer className="flex justify-between items-center mt-2!">
            <div className="flex gap-2">
              {!isEditing && (
                <Button
                  type="button"
                  color="info"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Button>
              )}
              {props.step &&
                ["created", "active"].includes(props.step) &&
                props?.onFinishTask && (
                  <Button
                    type="button"
                    color="success"
                    onClick={props.onFinishTask}
                  >
                    <Check className="w-4 h-4" />
                    Done
                  </Button>
                )}
            </div>

            {isEditing && (
              <Button
                color="success"
                type="submit"
                onClick={methods.handleSubmit(() => setIsEditing(false))}
              >
                Update
              </Button>
            )}
          </footer>
        </div>
      </FormProvider>
    </Container>
  );
};

const CreateContainer = (props: CreateTaskModalProps) => {
  const { methods, onSubmit } = props.controller({
    modalRef: props.ref as React.RefObject<TaskModalRef>,
  });

  return (
    <Container {...props}>
      <FormProvider {...methods}>
        <BaseContainer isEditing />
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

export const TaskModal = {
  Create: CreateContainer,
  Update: UpdateContainer,
};
