import { create } from "zustand";

export const useShopStore = create((set) => ({
    query: "",
    queryTrigger: false,
    totalPage: 0,
    pagination: {
        page: 1,
        size: 5,
    },

    setQuery: ({ query }) => set({ query: query }),
    setQueryTrigger: (value) => set({ queryTrigger: value }),
    setTotalPage: ({ totalPage }) => set({ totalPage: totalPage }),
    setPagination: ({ page, size }) =>
        set({ pagination: { page: page || 1, size: size || 5 } }),
}));
