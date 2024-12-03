import { create } from "zustand";

export const useLoadingStore = create((set) => ({
    spinner_status: false,
    setSpinnerStatus: ({ value }) =>
        set({ spinner_status: Boolean(value) || false }),
}));
