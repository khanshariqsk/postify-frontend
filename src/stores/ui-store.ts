import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

interface UIState {
  sidebarOpen: boolean;
  modalOpen: string | null;
  theme: "light" | "dark" | "system";
  notifications: Notification[];
}

interface Notification {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
}

interface UIActions {
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  openModal: (modalId: string) => void;
  closeModal: () => void;
  setTheme: (theme: "light" | "dark" | "system") => void;
  addNotification: (notification: Omit<Notification, "id">) => void;
  removeNotification: (id: string) => void;
}

type UIStore = UIState & UIActions;

export const useUIStore = create<UIStore>()(
  immer((set) => ({
    // State
    sidebarOpen: true,
    modalOpen: null,
    theme: "system",
    notifications: [],

    // Actions
    toggleSidebar: () =>
      set((state) => {
        state.sidebarOpen = !state.sidebarOpen;
      }),

    setSidebarOpen: (open) =>
      set((state) => {
        state.sidebarOpen = open;
      }),

    openModal: (modalId) =>
      set((state) => {
        state.modalOpen = modalId;
      }),

    closeModal: () =>
      set((state) => {
        state.modalOpen = null;
      }),

    setTheme: (theme) =>
      set((state) => {
        state.theme = theme;
      }),

    addNotification: (notification) =>
      set((state) => {
        const id = crypto.randomUUID();
        state.notifications.push({ ...notification, id });
      }),

    removeNotification: (id) =>
      set((state) => {
        state.notifications = state.notifications.filter((n) => n.id !== id);
      }),
  }))
);
