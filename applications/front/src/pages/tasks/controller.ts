import type { TaskModalRef } from "@components/task-modal";
import { useCallback, useRef, useState } from "react";
import type { Steps } from "types/steps";

function useTasksPageController() {
  const [selectedTaskId, setSelectedTaskId] = useState<string>("");
  const [selectedStep, setSelectedStep] = useState<Steps>();
  const updateModalRef = useRef<TaskModalRef>(null);
  const createModalRef = useRef<TaskModalRef>(null);

  const handleOpenDetails = useCallback(
    (id: string, step: Steps) => () => {
      setSelectedTaskId(id);
      setSelectedStep(step)
      updateModalRef.current?.setStep(step);
      updateModalRef.current?.show();
    },
    []
  );

  const handleOpenCreate = useCallback(
    (step: Steps) => () => {
      createModalRef.current?.setStep(step);
      createModalRef.current?.show();
    },
    []
  );

  return {
    selectedStep,
    selectedTaskId,
    updateModalRef,
    createModalRef,
    handleOpenCreate,
    handleOpenDetails,
  };
}

export { useTasksPageController };
