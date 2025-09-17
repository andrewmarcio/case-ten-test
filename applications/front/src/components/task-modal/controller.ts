import { useAddTask } from "@hooks/use-add-task";
import type React from "react";
import { useForm, type UseFormReturn } from "react-hook-form";
import type { TaskModalRef } from ".";
import { createTask } from "@services/tasks.service";

export interface ICreateTaskControllerProps {
  modalRef?: React.RefObject<TaskModalRef>;
}
export interface ICreateTaskControllerReturn {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    methods: UseFormReturn<FormValues, any, FormValues>;
    onSubmit: (data: FormValues) => void;
}
interface FormValues {
  title: string;
  description: string;
}

function useCreateTasksController({
  modalRef,
}: ICreateTaskControllerProps): ICreateTaskControllerReturn {
  const methods = useForm<FormValues>({
    defaultValues: {
      title: "",
      description: "",
    },
  });
  const addTask = useAddTask({ createTask });

  const onSubmit = (data: FormValues) => {
    addTask.mutate({
      step: modalRef?.current?.getStep() || "created",
      task: {
        title: data.title,
        description: data.description,
      },
    });
    methods.reset();
    modalRef?.current?.close();
  };

  return {
    methods,
    onSubmit,
  };
}

export { useCreateTasksController };
