
import Pagination from "@/app/components/dashboard/Pagination/Pagination";
import Search from "@/app/components/dashboard/Search/Search";
import UsersTable from "@/app/components/dashboard/UsersTable/UsersTable";
import { FadeIn } from "@/app/components/MotionPrimitives";
import { fetchUsers } from "@/app/lib/data";
import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MdPersonAdd } from "react-icons/md";

export const metadata: Metadata = {
    title: "Vortex Admin - Users",
};

async function UsersListSection({
    searchParams
}: {
    searchParams: Promise<{ page?: string, q?: string }>
}) {
    const resolvedParams = await searchParams;
    const q = resolvedParams.q?.toLowerCase() || '';
    const currentPage = parseInt(resolvedParams.page || '1', 10);
    const ITEMS_PER_PAGE = 5;

    const { count, users } = await fetchUsers(q, currentPage, ITEMS_PER_PAGE);

    return (
        <>
            <UsersTable users={users} />
            <Pagination count={count} itemsPerPage={ITEMS_PER_PAGE} />
        </>
    )
}

export default async function UsersPage({
    searchParams
}: { searchParams: Promise<{ page?: string, q?: string }> }) {

    return (
        <FadeIn className="p-5 rounded-xl bg-card border border-border shadow-xs flex flex-col gap-5">
            {/* search & add new */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <Suspense
                    fallback={
                        <div className="h-9.5 w-full sm:w-72 rounded-xl bg-muted animate-pulse" />
                    }
                >
                    <Search placeholder="Search for a user..." />
                </Suspense>

                <Link
                    href="/dashboard/users/add"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity shadow-xs shrink-0"
                >
                    <MdPersonAdd className="text-lg" />
                    <span>Add New User</span>
                </Link>
            </div>
            {/* users table & pag.. */}
            <Suspense
                fallback={
                    <div className="h-64 w-full rounded-xl bg-muted/40 animate-pulse" />
                }
            >
                <UsersListSection searchParams={searchParams} />
            </Suspense>

        </FadeIn>
    )
}