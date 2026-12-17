"use client";
import { Suspense, useState } from "react";
import Sidebar from "../Sidebar/Sidebar";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

interface ReqUserInfo {
    username: string;
    isAdmin: boolean;
    image?: string;
}

export default function DashboardShell({
    children,
    user
}: {
    children: React.ReactNode
    user: ReqUserInfo
}) {

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <Suspense
                fallback={
                    <aside className="hidden lg:block w-64 shrink-0 bg-card border-r border-border" />
                }
            >
                <Sidebar
                    isOpen={isSidebarOpen}
                    onClose={() => setIsSidebarOpen(false)}
                    user={user}
                />
            </Suspense>

            <div className="flex-1 flex flex-col min-w-0 p-4 sm:p-5 gap-5">
                <Suspense
                    fallback={
                        <header className="h-16 w-full rounded-xl bg-card border border-border animate-pulse" />
                    }
                >
                    <Navbar onMenuClick={() => setIsSidebarOpen(true)} />
                </Suspense>

                <main className="flex-1">{children}</main>
                <Footer />
            </div>
        </div>
    )
}