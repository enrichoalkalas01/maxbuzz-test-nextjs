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

import { NavMain } from "@/components/shadcn/dashboard/nav-main";
import { NavProjects } from "@/components/shadcn/dashboard/nav-projects";
import { NavUser } from "@/components/shadcn/dashboard/nav-user";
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
            title: "Orders",
            url: "#",
            icon: ShoppingBasket,
            isActive: true,
            items: [
                {
                    title: "List order",
                    url: "/dashboard/orders",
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
