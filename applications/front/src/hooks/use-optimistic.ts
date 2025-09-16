import { useState } from "react";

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

export { useOptimistic }