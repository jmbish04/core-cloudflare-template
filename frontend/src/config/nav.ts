import { LayoutDashboard, MessageSquare, Settings, Activity, FlaskConical, BookOpen, FileJson, FileText } from 'lucide-react';

export interface NavItem {
    title: string;
    href: string;
    icon: React.ElementType;
    external?: boolean;
    type?: 'link' | 'header';
}

export const navConfig: NavItem[] = [
    {
        title: 'Platform',
        href: '',
        icon: LayoutDashboard,
        type: 'header'
    },
    {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard
    },
    {
        title: 'Chat',
        href: '/chat',
        icon: MessageSquare
    },
    {
        title: 'Agent Lab',
        href: '/agent-lab',
        icon: FlaskConical
    },
    {
        title: 'PromptKit',
        href: '/promptkit',
        icon: MessageSquare
    },
    {
        title: 'Manifest Chat',
        href: '/manifest-chat',
        icon: MessageSquare
    },
    {
        title: 'Manifest Showcase',
        href: '/manifest-showcase',
        icon: LayoutDashboard
    },
    {
        title: 'Manifest Stats',
        href: '/manifest-stats',
        icon: Activity
    },
    {
        title: 'System',
        href: '',
        icon: Settings,
        type: 'header'
    },
    {
        title: 'Config',
        href: '/config',
        icon: Settings
    },
    {
        title: 'Health',
        href: '/health',
        icon: Activity
    },
    {
        title: 'Development',
        href: '',
        icon: BookOpen,
        type: 'header'
    },
    {
        title: 'Swagger UI',
        href: '/swagger',
        icon: BookOpen,
        external: true
    },
    {
        title: 'OpenAPI JSON',
        href: '/openapi.json',
        icon: FileJson,
        external: true
    },
    {
        title: 'OpenAPI YAML',
        href: '/openapi.yaml',
        icon: FileText,
        external: true
    }
];
