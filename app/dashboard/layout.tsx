
import { auth } from "@/auth";
import DashboardShell from "../components/dashboard/DashboardShell/DashboardShell";
import { Suspense } from "react";

async function DashboardSessionWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    const reqUserInfo = {
        username: session?.user?.username || "Guest",
        isAdmin: Boolean(session?.user?.isAdmin),
        image: session?.user?.image || "/noavatar.png",
    };

    return <DashboardShell user={reqUserInfo}>{children}</DashboardShell>;
}

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen w-full bg-background flex items-center justify-center text-sm text-muted-foreground">
                    Loading workspace...
                </div>
            }
        >
            <DashboardSessionWrapper>{children}</DashboardSessionWrapper>
        </Suspense>
    );
}