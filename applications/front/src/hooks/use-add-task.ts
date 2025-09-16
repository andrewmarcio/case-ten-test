import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Steps } from "types/steps";
import type { ITask } from "types/task";

async function createTask(step: Steps, task: Partial<ITask>) {
  const request = await fetch(`${import.meta.env.VITE_API_URL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ task: { ...task, status: step } }),
  });
  if (request.status !== 201) throw new Error("Task not created");
  return request.json();
}

export function useAddTask() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ step, task }: { step: Steps; task: Partial<ITask> }) =>
      createTask(step, task),
    onMutate: async ({ step, task }) => {
      console.log({ task });

      await queryClient.cancelQueries({ queryKey: ["tasks", step] });

      const previousTasks = queryClient.getQueryData<ITask[]>(["tasks", step]);

      if (previousTasks) {
        queryClient.setQueryData<ITask[]>(
          ["tasks", step],
          [
            ...previousTasks,
            { ...task, id: crypto.randomUUID(), loading: true } as ITask,
          ]
        );
      }

      return { previousTasks };
    },
    onError: (err, variables, context) => {
      console.log({ prev: context?.previousTasks });

      if (context?.previousTasks) {
        queryClient.setQueryData(
          ["tasks", variables.step],
          context.previousTasks
        );
      }
    },
    onSuccess: (newTask, variables) => {
      queryClient.setQueryData<ITask[]>(["tasks", variables.step], (old = []) =>
        old.map((task) =>
          task.id === newTask.id || task.loading
            ? { ...newTask, loading: false }
            : task
        )
      );
    },
  });
}
