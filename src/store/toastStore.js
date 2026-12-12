import { create } from "zustand";

let nextId = 0;

export const useToastStore = create((set) => ({
  toasts: [],
  add: ({ type = "info", message, duration = 4000 }) => {
    const id = ++nextId;
    set((s) => ({ toasts: [...s.toasts, { id, type, message }] }));
    setTimeout(() => {
      set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) }));
    }, duration);
    return id;
  },
  remove: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
}));

// ব্যবহার: toast.success("Saved"), toast.error("Failed")
export const toast = {
  success: (message) => useToastStore.getState().add({ type: "success", message }),
  error: (message) => useToastStore.getState().add({ type: "error", message }),
  info: (message) => useToastStore.getState().add({ type: "info", message }),
};