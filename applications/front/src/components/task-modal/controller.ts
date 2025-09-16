import { useAddTask } from "@hooks/use-add-task";
import type React from "react";
import { useForm } from "react-hook-form";
import type { TaskModalRef } from ".";
import type { Steps } from "types/steps";

interface FormValues {
  title: string;
  description: string;
}

function useCreateTasksController({
  modalRef,
}: {
  step: Steps;
  modalRef?: React.RefObject<TaskModalRef>;
}) {
  const methods = useForm<FormValues>({
    defaultValues: {
      title: "",
      description: "",
    },
  });
  const addTask = useAddTask();

  const onSubmit = (data: FormValues) => {
    addTask.mutate({
      step: modalRef?.current?.getStep() || 'created',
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
