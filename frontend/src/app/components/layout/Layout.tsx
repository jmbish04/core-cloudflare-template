import React from 'react';
import { Outlet } from 'react-router-dom';
// import Sidebar from './Sidebar'; // Deprecated
import Header from './Header';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/app-sidebar';

const Layout = () => {
    return (
        <SidebarProvider style={{ "--sidebar-width": "350px" } as React.CSSProperties}>
            <AppSidebar />
            <SidebarInset>
                <div className="flex flex-col h-full overflow-hidden">
                    <Header />
                    <main className="flex-1 overflow-auto bg-background p-4">
                        <Outlet />
                    </main>
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default Layout;
