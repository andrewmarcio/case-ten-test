import type { DragUpdate, OnDragEndResponder } from "@hello-pangea/dnd";
import { useCallback, useOptimistic, useTransition } from "react";
import type { Steps } from "types/steps";
import type { ITask } from "types/task";
import { useTasksManager } from "./use-task-manager";
import { fetchTasks, updateTasks } from "@services/tasks.service";

type StateProps = Record<Steps, ITask[]>;

function useDragAndDrop() {
  const { state, setState, isLoading, handleSearch } = useTasksManager({
    fetchTasks,
    updateTasks,
  });

  const [optimisticState, setOptimisticState] =
    useOptimistic<StateProps>(state);
  const [, startTransition] = useTransition();

  const reorder = useCallback(
    (list: ITask[], startIndex: number, endIndex: number) => {
      const result = Array.from(list);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result.map((task, index) => ({
        ...task,
        index,
        loading: index === endIndex,
      }));
    },
    []
  );

  const move = useCallback(
    (
      source: ITask[],
      destination: ITask[],
      droppableSource: DragUpdate["source"],
      droppableDestination: DragUpdate["destination"]
    ) => {
      const sourceClone = Array.from(source);
      const destClone = Array.from(destination);
      const [removed] = sourceClone.splice(droppableSource.index, 1);

      const movedItem = { ...removed, loading: true };

      destClone.splice(droppableDestination!.index, 0, removed);

      const result: Record<string, ITask[]> = {};
      result[droppableSource.droppableId] = sourceClone.map((task, index) => ({
        ...task,
        index,
        loading: false,
      }));
      result[droppableDestination!.droppableId] = destClone.map(
        (task, index) => ({
          ...task,
          index,
          loading: task.id === movedItem.id,
        })
      );

      return result;
    },
    []
  );

  const onDragEnd = useCallback(
    (currentState: StateProps): OnDragEndResponder =>
      (result) => {
        const { source, destination } = result;
        if (!destination) return;

        let updatedState = { ...currentState };

        if (source.droppableId === destination.droppableId) {
          const items = reorder(
            currentState[source.droppableId as Steps],
            source.index,
            destination.index
          );

          updatedState = {
            ...currentState,
            [source.droppableId]: items,
          };
        } else {
          const moveResult = move(
            currentState[source.droppableId as Steps],
            currentState[destination.droppableId as Steps],
            source,
            destination
          );

          updatedState = {
            ...currentState,
            ...moveResult,
          };
        }

        startTransition(() => setOptimisticState(updatedState));
        setState(updatedState);
      },
    [reorder, move, setState, setOptimisticState]
  );

  return {
    state: optimisticState,
    isLoading,
    onDragEnd,
    handleSearch,
    reorder,
    move
  };
}

export { useDragAndDrop };
