import * as React from "react"
import {
    AudioWaveform,
    BookOpen,
    Bot,
    Command,
    Frame,
    GalleryVerticalEnd,
    Map,
    PieChart,
    Settings2,
    SquareTerminal,
    MessageSquare,
    Activity,
    LayoutDashboard,
    Cpu,
    Sparkles
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavProjects } from "@/components/nav-projects"
import { NavUser } from "@/components/nav-user"
import { TeamSwitcher } from "@/components/team-switcher"
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarRail,
} from "@/components/ui/sidebar"

// Sample data - would typically come from config or props
const data = {
    user: {
        name: "User",
        email: "user@example.com",
        avatar: "/avatars/shadcn.jpg",
    },
    teams: [
        {
            name: "Colby Inc",
            logo: GalleryVerticalEnd,
            plan: "Enterprise",
        },
        {
            name: "Acme Corp.",
            logo: AudioWaveform,
            plan: "Startup",
        },
        {
            name: "Evil Corp.",
            logo: Command,
            plan: "Free",
        },
    ],
    navMain: [
        {
            title: "Dashboard",
            url: "/dashboard",
            icon: LayoutDashboard,
            isActive: true,
            items: [
                {
                    title: "Overview",
                    url: "/dashboard",
                },
                {
                    title: "Stats",
                    url: "/manifest-stats",
                },
            ],
        },
        {
            title: "Chat",
            url: "/chat",
            icon: MessageSquare,
            items: [
                {
                    title: "General Chat",
                    url: "/chat",
                },
                {
                    title: "Manifest Chat",
                    url: "/manifest-chat",
                },
                {
                    title: "Prompt Kit",
                    url: "/promptkit",
                },
            ],
        },
        {
            title: "Agent Lab",
            url: "/agent-lab",
            icon: Bot,
            items: [
                {
                    title: "Workbench",
                    url: "/agent-lab",
                },
                {
                    title: "Showcase",
                    url: "/manifest-showcase",
                },
            ],
        },
        {
            title: "System",
            url: "/health",
            icon: Settings2,
            items: [
                {
                    title: "Health",
                    url: "/health",
                },
                {
                    title: "Config",
                    url: "/config",
                },
                {
                    title: "Assistant Demo",
                    url: "/assistant-demo",
                }
            ],
        },
        {
            title: "Documentation",
            url: "/docs",
            icon: BookOpen,
            items: [
                {
                    title: "Overview",
                    url: "/docs",
                },
                {
                    title: "Backend",
                    url: "/docs/backend",
                },
                {
                    title: "Type Safety",
                    url: "/docs/backend/type-safety",
                },
            ],
        },
    ],
    projects: [
        {
            name: "Design Engineering",
            url: "#",
            icon: Frame,
        },
        {
            name: "Sales & Marketing",
            url: "#",
            icon: PieChart,
        },
        {
            name: "Travel",
            url: "#",
            icon: Map,
        },
    ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
    return (
        <Sidebar collapsible="icon" {...props}>
            <SidebarHeader>
                <TeamSwitcher teams={data.teams} />
            </SidebarHeader>
            <SidebarContent>
                <NavMain items={data.navMain} />
                <NavProjects projects={data.projects} />
            </SidebarContent>
            <SidebarFooter>
                <NavUser user={data.user} />
            </SidebarFooter>
            <SidebarRail />
        </Sidebar>
    )
}
