import { create } from "zustand";

export const useDialogStore = create((set) => ({
    dialog_status: false,
    setDialogStatus: ({ value }) =>
        set({ dialog_status: Boolean(value) || false }),

    // Component State
    component: null,
    setComponent: (value) => set({ component: value }),

    // Header State
    headerActive: false,
    headerTitle: null,
    headerSubTitle: null,
    headerComponent: null,
    setHeader: ({
        headerActive = false,
        headerTitle = null,
        headerSubTitle = null,
        headerComponent = null,
    }) =>
        set({
            headerActive: headerActive || false,
            headerTitle: headerTitle || null,
            headerSubTitle: headerSubTitle || null,
            headerComponent: headerComponent || null,
        }),

    // Footer State
    footerActive: false,
    footerText: null,
    footerComponent: null,
    setFooter: ({ footerActive, footerComponent, footerText }) =>
        set({
            footerActive: footerActive || false,
            footerComponent: footerComponent || null,
            footerText: footerText || null,
        }),
}));
