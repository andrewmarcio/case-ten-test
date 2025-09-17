import { renderHook, act } from '@testing-library/react';
import { useOptimistic } from '../use-optimistic';

describe('useOptimistic Hook', () => {
  it('should initialize with initial state', () => {
    const initialState = { count: 0 };
    const { result } = renderHook(() => useOptimistic(initialState));

    expect(result.current.optimisticState).toEqual(initialState);
  });

  it('should update optimistic state', () => {
    const initialState = { count: 0 };
    const { result } = renderHook(() => useOptimistic(initialState));

    act(() => {
      result.current.setOptimistic((prev) => ({ count: prev.count + 1 }));
    });

    expect(result.current.optimisticState).toEqual({ count: 1 });
  });

  it('should allow rollback to previous state', () => {
    const initialState = { count: 0 };
    const { result } = renderHook(() => useOptimistic(initialState));

    act(() => {
      result.current.setOptimistic((prev) => ({ count: prev.count + 1 }));
    });

    expect(result.current.optimisticState).toEqual({ count: 1 });

    act(() => {
      result.current.rollback();
    });

    expect(result.current.optimisticState).toEqual({ count: 0 });
  });

  it('should maintain rollback state through multiple updates', () => {
    const initialState = { count: 0 };
    const { result } = renderHook(() => useOptimistic(initialState));

    act(() => {
      result.current.setOptimistic((prev) => ({ count: prev.count + 1 }));
    });

    act(() => {
      result.current.setOptimistic((prev) => ({ count: prev.count + 1 }));
    });

    expect(result.current.optimisticState).toEqual({ count: 2 });

    act(() => {
      result.current.rollback();
    });

    expect(result.current.optimisticState).toEqual({ count: 1 });
  });

  it('should allow direct state updates with setState', () => {
    const initialState = { count: 0 };
    const { result } = renderHook(() => useOptimistic(initialState));

    act(() => {
      result.current.setState({ count: 5 });
    });

    expect(result.current.optimisticState).toEqual({ count: 5 });
  });

  it('should handle complex state objects', () => {
    const initialState = { users: ['Alice'], settings: { theme: 'light' } };
    const { result } = renderHook(() => useOptimistic(initialState));

    act(() => {
      result.current.setOptimistic((prev) => ({
        ...prev,
        users: [...prev.users, 'Bob'],
        settings: { ...prev.settings, theme: 'dark' }
      }));
    });

    expect(result.current.optimisticState).toEqual({
      users: ['Alice', 'Bob'],
      settings: { theme: 'dark' }
    });

    act(() => {
      result.current.rollback();
    });

    expect(result.current.optimisticState).toEqual(initialState);
  });
});