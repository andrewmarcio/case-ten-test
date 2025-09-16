import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { Steps } from "types/steps";
import type { ITask } from "types/task";
import { useDebounce } from "./use-debounce";

type StateProps = Record<Steps, ITask[]>;

async function fetchTasks(step: Steps): Promise<ITask[]> {
  const request = await fetch(
    `${import.meta.env.VITE_API_URL}/by-status/${step}`,
    {
      method: "GET",
      headers: { Accept: "application/json" },
    }
  );
  return await request.json();
}

async function updateTasks(step: Steps, tasks: ITask[]) {
  const request = await fetch(
    `${import.meta.env.VITE_API_URL}/by-status-list/${step}`,
    {
      method: "PATCH",
      headers: {
        Accept: "application/json",
        "Content-type": "application/json",
      },
      body: JSON.stringify({ list: tasks }),
    }
  );

  if (request.status !== 200) throw new Error("Erro ao atualizar tasks");
  return await request.json();
}

function useOptimistic<T>(initialState: T) {
  const [optimisticState, setOptimisticState] = useState<T>(initialState);
  const [rollbackState, setRollbackState] = useState<T>(initialState);

  const setOptimistic = (updater: (prev: T) => T) => {
    setRollbackState(optimisticState);
    setOptimisticState(updater);
  };

  const rollback = () => setOptimisticState(rollbackState);

  return {
    optimisticState,
    setOptimistic,
    rollback,
    setState: setOptimisticState,
  };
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

  const originalState: StateProps = useMemo(
    () => ({ created, active, finished }),
    [created, active, finished]
  );

  const { optimisticState, setOptimistic, rollback, setState } =
    useOptimistic<StateProps>(originalState);

  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 300);

  const handleSearch = useCallback(
    ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) =>
      setSearchTerm(value),
    []
  );

  useEffect(() => {
    if (!debouncedSearch.trim()) {
      setState(originalState);
      return;
    }

    const lower = debouncedSearch.toLowerCase();
    setState({
      created: originalState.created.filter(
        (t) =>
          t.title?.toLowerCase().includes(lower) ||
          t.description?.toLowerCase().includes(lower)
      ),
      active: originalState.active.filter(
        (t) =>
          t.title?.toLowerCase().includes(lower) ||
          t.description?.toLowerCase().includes(lower)
      ),
      finished: originalState.finished.filter(
        (t) =>
          t.title?.toLowerCase().includes(lower) ||
          t.description?.toLowerCase().includes(lower)
      ),
    });
  }, [debouncedSearch, originalState]);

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
      setOptimistic(() => updatedState);
      for (const step of Object.keys(updatedState) as Steps[]) {
        queryClient.setQueryData(["tasks", step], updatedState[step]);
      }
    },
    onSuccess: (updatedState) => {
      setState(updatedState);
      for (const step of Object.keys(updatedState) as Steps[]) {
        queryClient.setQueryData(["tasks", step], updatedState[step]);
      }
    },
    onError: () => {
      rollback();
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  return {
    state: optimisticState,
    isLoading: mutation.isPending,
    setState: (newState: StateProps) => mutation.mutate(newState),
    handleSearch,
    rollback,
    refetchAll: () => queryClient.invalidateQueries({ queryKey: ["tasks"] }),
  };
}
