import { useAddTask } from "@hooks/use-add-task";
import {
  createTask,
  finished,
  getTaskById,
  updateTask,
} from "@services/tasks.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type React from "react";
import { useCallback, useEffect, useState } from "react";
import { useForm, type UseFormReturn } from "react-hook-form";
import type { ITask } from "types/task";
import type { TaskModalRef } from ".";
import type { Steps } from "types/steps";

export interface ICreateTaskControllerProps {
  modalRef?: React.RefObject<TaskModalRef>;
}
export interface ICreateTaskControllerReturn {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  methods: UseFormReturn<FormValues, any, FormValues>;
  onSubmit: (data: FormValues) => void;
}

export interface IUpdateTaskControllerProps {
  tasksId?: string;
  selectedStep?: Steps;
  modalRef?: React.RefObject<TaskModalRef>;
}
export interface IUpdateTaskControllerReturn {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  methods: UseFormReturn<ITask, any, ITask>;
  isEditing: boolean;
  isLoading: boolean;
  handleClose: () => void;
  setIsEditing: (value: boolean) => () => void;
  onSubmit: (data: ITask) => void;
  handleFinished: () => Promise<void>;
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

function useUpdateTasksController({
  modalRef,
  tasksId,
  selectedStep,
}: IUpdateTaskControllerProps): IUpdateTaskControllerReturn {
  const [isEditing, setIsEditing] = useState(false);

  const methods = useForm<ITask>({
    defaultValues: {
      id: "",
      title: "",
      description: "",
    },
  });

  const { data: task, isLoading } = useQuery({
    queryKey: ["task", tasksId],
    queryFn: async () => {
      if (tasksId) return await getTaskById(tasksId);
    },
    enabled: !!tasksId,
  });

  const queryClient = useQueryClient();

  const updateTaskMutation = useMutation({
    mutationFn: async (updatedData: ITask) => {
      if (tasksId) return await updateTask(tasksId, updatedData);
      return Promise.reject("No task ID");
    },
    onSuccess: (updatedTask: ITask) => {
      console.log({updatedTask});
      
      queryClient.invalidateQueries({
        queryKey: ["tasks", updatedTask.status],
      });
      setIsEditing(false);
    },
    onError: () => {},
  });

  const handleClose = useCallback(() => {
    setIsEditing(false);
  }, []);

  const handleIsEditing = useCallback(
    (value: boolean) => () => {
      setIsEditing(value);
    },
    []
  );

  const handleFinished = useCallback(async () => {
    await finished?.(tasksId || "");
    queryClient.invalidateQueries({ queryKey: ["tasks", selectedStep] });
    queryClient.invalidateQueries({ queryKey: ["tasks", "finished"] });
    modalRef?.current?.close();
  }, [tasksId, selectedStep, queryClient]);

  const onSubmit = useCallback(
    (data: ITask) => {
      console.log({ data });
      
      updateTaskMutation.mutate(data);
      modalRef?.current?.close();
    },
    [updateTaskMutation]
  );

  useEffect(() => {
    if (task) {
      methods.reset(task);
    }
  }, [task, methods]);

  return {
    methods,
    isEditing,
    isLoading,
    onSubmit,
    handleClose,
    handleFinished,
    setIsEditing: handleIsEditing,
  };
}

export { useCreateTasksController, useUpdateTasksController };
