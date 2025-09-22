import {
  Button,
  Dialog,
  Input,
  InputSkeleton,
  Textarea,
  TextareaSkeleton,
  type DialogRef,
} from "@components";
import { Check, CheckList, Edit } from "@components/icons";
import React, { useImperativeHandle, useRef, useState } from "react";
import { FormProvider, useFormContext } from "react-hook-form";
import type { Steps } from "types/steps";
import {
  type ICreateTaskControllerProps,
  type ICreateTaskControllerReturn,
  type IUpdateTaskControllerProps,
  type IUpdateTaskControllerReturn,
} from "./controller";

export type TaskModalRef = DialogRef & {
  getStep(): Steps;
  getTaskId(): string;
  setStep(step: Steps): void;
  setTaskId(id: string): void;
};

type TaskModalProps = {
  title?: string;
  step?: Steps;
  ref?: React.Ref<TaskModalRef>;
  onClose?: () => void;
};

type CreateTaskModalProps = TaskModalProps & {
  controller: (
    props: ICreateTaskControllerProps
  ) => ICreateTaskControllerReturn;
};

type UpdateTaskModalProps = TaskModalProps & {
  taskId?: string;
  selectedStep?: Steps;
  controller: (
    props: IUpdateTaskControllerProps
  ) => IUpdateTaskControllerReturn;
};

const Container = ({
  children,
  ref,
  ...props
}: React.PropsWithChildren<TaskModalProps>) => {
  const dialogRef = useRef<DialogRef>(null);
  const [step, setStep] = useState<Steps>(props.step ?? "created");
  const [taskId, setTaskId] = useState<string>("");

  useImperativeHandle(
    ref,
    () => ({
      show: () => dialogRef.current?.show(),
      close: () => dialogRef.current?.close(),
      getStep: () => step,
      getTaskId: () => taskId,
      setStep: (newStep: Steps) => setStep(newStep),
      setTaskId: (id: string) => {
        setTaskId(id);
      },
    }),
    [step, taskId]
  );

  return (
    <Dialog
      ref={dialogRef}
      onClose={props.onClose}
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

const BaseContainer = ({
  isEditing,
  loading,
}: {
  isEditing?: boolean;
  loading?: boolean;
}) => {
  const methods = useFormContext();
  const { formState: { errors } } = methods;
  
  if (loading) {
    return (
      <div className="flex flex-col gap-4 pt-4!">
        <InputSkeleton />
        <TextareaSkeleton />
      </div>
    );
  }
  return (
    <div className="flex flex-col gap-4 pt-4!">
      <Input
        {...methods?.register("title")}
        label="Title"
        placeholder="task title"
        disabled={!isEditing}
        error={errors.title?.message as string}
      />
      <Textarea
        {...methods?.register("description")}
        label="Description"
        rows={10}
        disabled={!isEditing}
        error={errors.description?.message as string}
      />
    </div>
  );
};

const UpdateContainer = (props: UpdateTaskModalProps) => {
  const {
    methods,
    isEditing,
    isLoading,
    onSubmit,
    handleClose,
    setIsEditing,
    handleFinished,
  } = props.controller({
    modalRef: props.ref as React.RefObject<TaskModalRef>,
    tasksId: props.taskId,
    selectedStep: props.selectedStep,
  });

  return (
    <Container onClose={handleClose} {...props}>
      <FormProvider {...methods}>
        <div className="flex flex-col gap-4">
          <BaseContainer {...{ isEditing, loading: isLoading }} />
          {props.selectedStep !== "finished" && (
            <footer className="flex justify-end items-center mt-2!">
              <div className="flex gap-2">
                {!isEditing && (
                  <Button
                    className="w-30!"
                    type="button"
                    color="base"
                    constrained
                    onClick={setIsEditing(true)}
                    disabled={isLoading}
                  >
                    <Edit className="w-4 h-4" fill="#fff" />
                    Edit
                  </Button>
                )}
                {!isEditing &&
                  props.selectedStep &&
                  ["created", "active"].includes(props.selectedStep) && (
                    <Button
                      className="w-30!"
                      type="button"
                      color="success"
                      constrained
                      onClick={handleFinished}
                      disabled={isLoading}
                    >
                      <Check className="w-4 h-4" fill="#fff" />
                      Done
                    </Button>
                  )}
              </div>

              {isEditing && (
                <div className="flex gap-2">
                  <Button
                    className="w-30!"
                    color="base"
                    type="button"
                    constrained
                    onClick={setIsEditing(false)}
                    disabled={isLoading}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="w-30!"
                    color="success"
                    type="submit"
                    constrained
                    onClick={methods.handleSubmit(onSubmit)}
                    disabled={isLoading}
                  >
                    Update
                  </Button>
                </div>
              )}
            </footer>
          )}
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
            constrained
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
