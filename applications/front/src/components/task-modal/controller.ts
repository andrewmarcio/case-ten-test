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
import {
  CreateTaskSchema,
  UpdateTaskSchema,
  type CreateTaskInput,
  type UpdateTaskInput,
} from "@validations/schemas";
import { zodResolver } from "@hookform/resolvers/zod";

export interface ICreateTaskControllerProps {
  modalRef?: React.RefObject<TaskModalRef>;
}
export interface ICreateTaskControllerReturn {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  methods: UseFormReturn<CreateTaskInput, any, CreateTaskInput>;
  onSubmit: (data: CreateTaskInput) => void;
}

export interface IUpdateTaskControllerProps {
  tasksId?: string;
  selectedStep?: Steps;
  modalRef?: React.RefObject<TaskModalRef>;
}
export interface IUpdateTaskControllerReturn {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  methods: UseFormReturn<UpdateTaskInput, any, UpdateTaskInput>;
  isEditing: boolean;
  isLoading: boolean;
  handleClose: () => void;
  setIsEditing: (value: boolean) => () => void;
  onSubmit: (data: UpdateTaskInput) => void;
  handleFinished: () => Promise<void>;
}

function useCreateTasksController({
  modalRef,
}: ICreateTaskControllerProps): ICreateTaskControllerReturn {
  const methods = useForm<CreateTaskInput>({
    resolver: zodResolver(CreateTaskSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });
  const addTask = useAddTask({ createTask });

  const onSubmit = (data: CreateTaskInput) => {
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

  const methods = useForm<UpdateTaskInput>({
    resolver: zodResolver(UpdateTaskSchema),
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
      if (!tasksId) return Promise.reject("No task ID");
      return await updateTask(tasksId, updatedData);
    },
    onSuccess: (updatedTask: ITask) => {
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
      updateTaskMutation.mutate(data);
      modalRef?.current?.close();
    },
    [updateTaskMutation]
  );

  useEffect(() => {
    if (task) {
      const { description, title, id, index, status } = task;
      methods.reset({
        description,
        title,
        id,
        index,
        status,
      } as UpdateTaskInput);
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
