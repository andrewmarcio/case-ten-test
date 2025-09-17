import type { DragUpdate, DropResult } from "@hello-pangea/dnd";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { act, renderHook } from "@testing-library/react";
import React from "react";
import type { ITask } from "types/task";
import { useDragAndDrop } from "../use-drag-and-drop";

jest.mock("@services/tasks.service", () => ({
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  fetchTasks: jest.fn(async (step: string) => Promise.resolve([])),
  updateTasks: jest.fn(async (step: string, tasks: ITask[]) =>
    Promise.resolve(tasks)
  ),
}));

// Mock useTasksManager hook
jest.mock("../use-task-manager", () => ({
  useTasksManager: () => ({
    state: {
      created: [],
      active: [],
      completed: [],
    },
    setState: jest.fn(),
    isLoading: false,
    handleSearch: jest.fn(),
  }),
}));

describe("useDragAndDrop Hook", () => {
  let queryClient: QueryClient;

  beforeEach(() => {
    queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          retry: false,
        },
      },
    });
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );

  describe("reorder function", () => {
    it("should reorder tasks within the same list", () => {
      const { result } = renderHook(() => useDragAndDrop(), { wrapper });

      const mockTasks: ITask[] = [
        { id: "1", title: "Task 1", index: 0 },
        { id: "2", title: "Task 2", index: 1 },
        { id: "3", title: "Task 3", index: 2 },
      ] as ITask[];

      act(() => {
        const reorderedTasks = result.current.reorder(mockTasks, 0, 2);

        expect(reorderedTasks[2].id).toBe("1");
        expect(reorderedTasks[2].loading).toBe(true);
        expect(reorderedTasks.map((t) => t.id)).toEqual(["2", "3", "1"]);
      });
    });
  });

  describe("move function", () => {
    it("should move tasks between different lists", () => {
      const { result } = renderHook(() => useDragAndDrop(), { wrapper });

      const sourceTasks: ITask[] = [
        { id: "1", title: "Task 1", index: 0 },
        { id: "2", title: "Task 2", index: 1 },
      ] as ITask[];

      const destTasks: ITask[] = [
        { id: "3", title: "Task 3", index: 0 },
      ] as ITask[];

      const dragUpdate: DragUpdate = {
        source: {
          droppableId: "created",
          index: 0,
        },
        destination: {
          droppableId: "active",
          index: 1,
        },
      } as DragUpdate;

      act(() => {
        const moveResult = result.current.move(
          sourceTasks,
          destTasks,
          dragUpdate.source,
          dragUpdate.destination
        );

        expect(moveResult[dragUpdate.source.droppableId].length).toBe(1);
        expect(moveResult[dragUpdate.destination!.droppableId].length).toBe(2);
        expect(moveResult[dragUpdate.destination!.droppableId][1].id).toBe("1");
        expect(moveResult[dragUpdate.destination!.droppableId][1].loading).toBe(
          true
        );
      });
    });
  });

  describe("onDragEnd", () => {
    it("should handle task reordering within the same list", () => {
      const { result } = renderHook(() => useDragAndDrop(), { wrapper });

      const mockDragEnd: DropResult<string> = {
        source: {
          droppableId: "created",
          index: 0,
        },
        destination: {
          droppableId: "created",
          index: 1,
        },
        draggableId: "1",
        reason: "DROP",
        mode: "FLUID",
        combine: null,
        type: "DEFAULT",
      };

      const responderProvided = {
        announce: jest.fn(),
      };

      act(() => {
        result.current.onDragEnd({ ...result.current.state })(
          mockDragEnd,
          responderProvided
        );
      });

      // The actual state updates will be handled by the mocked useTasksManager
      // We're mainly testing that the function executes without errors
      expect(true).toBeTruthy();
    });
  });
});
