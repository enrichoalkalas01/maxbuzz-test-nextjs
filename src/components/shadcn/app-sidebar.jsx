"use client";

import * as React from "react";
import {
    AudioWaveform,
    BookOpen,
    Bot,
    GalleryVerticalEnd,
    PackageSearch,
    Users,
    ShoppingBasket,
} from "lucide-react";

import { NavMain } from "@/components/shadcn/nav-main";
import { NavProjects } from "@/components/shadcn/nav-projects";
import { NavUser } from "@/components/shadcn/nav-user";
import { TeamSwitcher } from "@/components/shadcn/team-switcher";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
} from "@/components/shadcn/ui/sidebar";

// This is sample data.
const data = {
    user: {
        name: "shadcn",
        email: "m@example.com",
        avatar: "/avatars/shadcn.jpg",
    },
    teams: [
        {
            name: "Acme Inc",
            logo: GalleryVerticalEnd,
            plan: "Enterprise",
        },
    ],
    navMain: [
        {
            title: "Products",
            url: "#",
            icon: PackageSearch,
            isActive: true,
            items: [
                {
                    title: "List Data",
                    url: "/admin/products",
                },
                {
                    title: "Create Data",
                    url: "/admin/products/create",
                },
            ],
        },
        {
            title: "Orders",
            url: "#",
            icon: ShoppingBasket,
            isActive: true,
            items: [
                {
                    title: "List Data",
                    url: "/admin/orders",
                },
                {
                    title: "Create Data",
                    url: "/admin/orders/create",
                },
            ],
        },
        {
            title: "Users",
            url: "#",
            icon: Users,
            isActive: false,
            items: [
                {
                    title: "List Data",
                    url: "/admin/users",
                },
                {
                    title: "Create Data",
                    url: "/admin/users/create",
                },
            ],
        },
        {
            title: "Models",
            url: "#",
            icon: Bot,
            items: [
                {
                    title: "Genesis",
                    url: "#",
                },
            ],
        },
    ],
};

export function AppSidebar({ ...props }) {
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <TeamSwitcher teams={data.teams} />
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    );
}
