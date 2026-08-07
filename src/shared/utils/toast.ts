// src/shared/utils/toast.ts
export type ToastType = 'success' | 'error' | 'info' | 'warning';
export interface ToastData { id: string; type: ToastType; title: string; message?: string; }
type Listener = (toasts: ToastData[]) => void;

class ToastEmitter {
  private listeners: Set<Listener> = new Set();
  private toasts: ToastData[] = [];
  private timers: Map<string, ReturnType<typeof setTimeout>> = new Map();

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener([...this.toasts]);
    return () => { this.listeners.delete(listener); };
  }
  private notify() { this.listeners.forEach((l) => l([...this.toasts])); }
  show(config: Omit<ToastData, 'id'>, durationMs = 3500) {
    const id = Math.random().toString(36).substring(2, 9);
    this.toasts = [...this.toasts, { id, ...config }];
    this.notify();
    if (durationMs > 0) this.startTimer(id, durationMs);
  }
  private startTimer(id: string, durationMs: number) {
    this.clearTimer(id);
    const timer = setTimeout(() => this.dismiss(id), durationMs + 500);
    this.timers.set(id, timer);
  }
  dismiss(id: string) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.clearTimer(id);
    this.notify();
  }
  private clearTimer(id: string) {
    const timer = this.timers.get(id);
    if (timer) { clearTimeout(timer); this.timers.delete(id); }
  }
  pause(id: string) { this.clearTimer(id); }
  resume(id: string) { this.startTimer(id, 2500); }
}

export const toastEmitter = new ToastEmitter();
export const toastSuccess = (title: string, message?: string) => toastEmitter.show({ type: 'success', title, message });
export const toastError = (title: string, message?: string) => toastEmitter.show({ type: 'error', title, message });
export const toastInfo = (title: string, message?: string) => toastEmitter.show({ type: 'info', title, message });
export const toastWarning = (title: string, message?: string) => toastEmitter.show({ type: 'warning', title, message });