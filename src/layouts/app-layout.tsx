import type { ReactNode } from "react";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

interface AppLayoutProps {
    children: ReactNode;
}

const AppLayout = ({ children }: AppLayoutProps) => {
    return (
        <SidebarProvider>
            <AppSidebar />
            <SidebarInset className="bg-[#f5f7f9] overflow-hidden">
                <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border/40 bg-background/60 px-6 backdrop-blur-xl transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12 md:px-4">
                    <div className="flex items-center gap-3">
                        <SidebarTrigger className="-ml-2 h-9 w-9 rounded-xl hover:bg-secondary transition-all duration-300" />
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto overflow-x-hidden">
                    <div className="px-4 py-8 md:px-8 lg:px-12 animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out">
                        <div className="mx-auto w-full max-w-7xl">
                            {children}
                        </div>
                    </div>
                </main>
            </SidebarInset>
        </SidebarProvider>
    );
};

export default AppLayout;
