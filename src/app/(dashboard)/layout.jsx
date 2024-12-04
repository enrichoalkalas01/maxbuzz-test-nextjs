import { AppSidebar } from "@/components/shadcn/dashboard/app-sidebar";
import { Separator } from "@/components/shadcn/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/shadcn/ui/sidebar";
import { BreadcrumbWrapper } from "@/components/generals/breadcrumbs/breadcrumb";
import { WrapperDialog } from "@/components/generals/modals/wrapper-diialog";
import { Toaster } from "sonner";

export default function LayoutAdmin({ children }) {
    return (
        <>
            <SidebarProvider>
                <AppSidebar />
                <SidebarInset>
                    <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
                        <div className="flex items-center gap-2 px-4">
                            <SidebarTrigger className="-ml-1" />
                            <Separator
                                orientation="vertical"
                                className="mr-2 h-4"
                            />
                            <BreadcrumbWrapper />
                        </div>
                    </header>
                    <section className="w-full px-4">
                        {children}
                        <Toaster expand richColors position="top-right" />
                        <WrapperDialog />
                    </section>
                </SidebarInset>
            </SidebarProvider>
        </>
    );
}
