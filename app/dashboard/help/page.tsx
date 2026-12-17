import { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@/auth";
import HelpClient from "./HelpClient";

export const metadata: Metadata = {
    title: "Help & Documentation | Vortex Admin",
    description: "System guide, RBAC permissions matrix, and demo credentials.",
};

async function HelpContent() {
    const session = await auth();
    const isAdmin = Boolean(session?.user?.isAdmin);
    const username = session?.user?.username || session?.user?.name || "Team Member";

    return (
        <HelpClient
            currentRole={isAdmin ? "admin" : "staff"}
            username={username}
        />
    );
}

function HelpSkeleton() {
    return (
        <div className="flex flex-col gap-6 animate-pulse">
            {/* Hero Banner Skeleton */}
            <div className="h-36 rounded-xl bg-card border border-border" />

            {/* Quick Navigation Cards Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[1, 2, 3].map((item) => (
                    <div
                        key={item}
                        className="h-32 rounded-xl bg-card border border-border"
                    />
                ))}
            </div>

            {/* Main Content Grid Skeleton */}
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                <div className="xl:col-span-3 h-96 rounded-xl bg-card border border-border" />
                <div className="xl:col-span-2 flex flex-col gap-6">
                    <div className="h-56 rounded-xl bg-card border border-border" />
                    <div className="h-48 rounded-xl bg-card border border-border" />
                </div>
            </div>
        </div>
    );
}

export default function HelpPage() {
    return (
        <Suspense fallback={<HelpSkeleton />}>
            <HelpContent />
        </Suspense>
    );
}