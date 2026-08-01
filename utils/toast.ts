// utils/toast.ts

export type ToastType = "success" | "error" | "info" | "warning";

export interface ToastData {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
}

type Listener = (toasts: ToastData[]) => void;

class ToastEmitter {
  private listeners: Set<Listener> = new Set();
  private toasts: ToastData[] = [];
  private timers: Map<string, ReturnType<typeof setTimeout>> = new Map();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener([...this.toasts]));
  }

  show(config: Omit<ToastData, "id">, durationMs = 3500) {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastData = { id, ...config };

    this.toasts = [...this.toasts, newToast];
    this.notify();

    if (durationMs > 0) {
      this.startTimer(id, durationMs);
    }
  }

  private startTimer(id: string, durationMs: number) {
    this.clearTimer(id);
    // Wait 500ms for the slide-down animation to finish before starting the clock
    const timer = setTimeout(() => {
      this.dismiss(id);
    }, durationMs + 500); 
    this.timers.set(id, timer);
  }

  pause(id: string) {
    this.clearTimer(id);
  }

  resume(id: string) {
    // Give 2.5 more seconds to read after letting go
    this.startTimer(id, 2500);
  }

  private clearTimer(id: string) {
    const timer = this.timers.get(id);
    if (timer) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }

  dismiss(id: string) {
    this.clearTimer(id);
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.notify();
  }
}

export const toastEmitter = new ToastEmitter();

export const toastSuccess = (title: string, message?: string) =>
  toastEmitter.show({ type: "success", title, message });

export const toastError = (title: string, message?: string) =>
  toastEmitter.show({ type: "error", title, message });

export const toastInfo = (title: string, message?: string) =>
  toastEmitter.show({ type: "info", title, message });

export const toastWarning = (title: string, message?: string) =>
  toastEmitter.show({ type: "warning", title, message });