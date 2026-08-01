// utils/emitter.ts
type Listener<T> = (val: T) => void;

export function createEmitter<T = void>() {
  let listeners: Listener<T>[] = [];

  return {
    subscribe: (listener: Listener<T>) => {
      listeners.push(listener);
      return () => {
        listeners = listeners.filter((l) => l !== listener);
      };
    },
    emit: (val: T) => {
      listeners.forEach((l) => l(val));
    },
  };
}