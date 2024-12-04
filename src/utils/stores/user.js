import { create } from "zustand";

import UniversalCookies from "universal-cookie";
const cookies = new UniversalCookies(null, { path: "/" });

export const useUserStore = create((set) => ({
    user: cookies.get("user"),
    access_token: cookies.get("access_token"),
    refresh_access_token: cookies.get("refresh_access_token"),
}));
