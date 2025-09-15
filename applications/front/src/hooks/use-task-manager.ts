import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type { Steps } from "types/steps";
import type { ITask } from "types/task";

type StateProps = Record<Steps, ITask[]>;

async function fetchTasks(step: Steps): Promise<ITask[]> {
  const request = await fetch(
    `${import.meta.env.VITE_API_URL}/by-status/${step}`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    }
  );
  return await request.json();
}

async function updateTasks(step: Steps, tasks: ITask[]) {
  try {
    const request = await fetch(
      `${import.meta.env.VITE_API_URL}/by-status-list/${step}`,
      {
        method: "PATCH",
        headers: {
          Accept: "application/json",
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          list: tasks,
        }),
      }
    );

    if (request.status !== 200) throw new Error("Erro to update tasks");

    return await request.json();
  } catch (error) {
    throw new Error((error as any).message);
  }
}

export function useTasksManager() {
  const queryClient = useQueryClient();

  const { data: created = [] } = useQuery({
    queryKey: ["tasks", "created"],
    queryFn: () => fetchTasks("created"),
  });

  const { data: active = [] } = useQuery({
    queryKey: ["tasks", "active"],
    queryFn: () => fetchTasks("active"),
  });

  const { data: finished = [] } = useQuery({
    queryKey: ["tasks", "finished"],
    queryFn: () => fetchTasks("finished"),
  });

  const state: StateProps = { created, active, finished };

  const mutation = useMutation({
    mutationFn: async (updatedState: StateProps) => {
      const [created, active, finished] = await Promise.all([
        updateTasks("created", updatedState.created),
        updateTasks("active", updatedState.active),
        updateTasks("finished", updatedState.finished),
      ]);
      return { created, active, finished };
    },
    onMutate: (updatedState) => {
      for (const step of Object.keys(updatedState) as Steps[]) {
        queryClient.setQueryData(["tasks", step], updatedState[step]);
      }
    },
    onSuccess: (updatedState) => {
      console.log({ created: updatedState.created.body });

      const cleanedState: StateProps = Object.fromEntries(
        Object.entries(updatedState).map(([step, tasks]) => [
          step,
          tasks.map((task: ITask) => ({ ...task, loading: false })),
        ])
      ) as StateProps;

      for (const step of Object.keys(cleanedState) as Steps[]) {
        queryClient.setQueryData(["tasks", step], cleanedState[step]);
      }
    },
    onError: (err) => {
      console.error("Erro ao atualizar tarefas:", err);
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  return {
    state,
    isLoading: mutation.isPending,
    setState: (newState: StateProps) => mutation.mutate(newState),
    refetchAll: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  };
}
