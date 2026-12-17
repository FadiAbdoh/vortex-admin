
import Pagination from "@/app/components/dashboard/Pagination/Pagination";
import ProductsTable from "@/app/components/dashboard/ProductsTable/ProductsTable";
import Search from "@/app/components/dashboard/Search/Search";
import { FadeIn } from "@/app/components/MotionPrimitives";
import { fetchProducts } from "@/app/lib/data";
import { auth } from "@/auth";
import { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { MdAddShoppingCart } from "react-icons/md";


export const metadata: Metadata = {
    title: "Vortex Admin - Products",
};

async function ProductsListSection({
    searchParams
}: {
    searchParams: Promise<{ q?: string, page?: string }>
}) {
    const resolvedParams = await searchParams;
    const q = resolvedParams.q?.toLowerCase() || '';
    const currentPage = parseInt(resolvedParams.page || '1', 10);
    const ITEMS_PER_PAGE = 5;

    const [{ count, products }, session] = await Promise.all([
        fetchProducts(q, currentPage, ITEMS_PER_PAGE),
        auth(),
    ]);

    console.log()

    return (
        <>
            <ProductsTable 
                products={products} 
                currentUserId={session?.user.id || ''}
                isAdmin={Boolean(session?.user.isAdmin)}
            />
            <Pagination count={count} itemsPerPage={ITEMS_PER_PAGE} />
        </>
    )
}

export default function ProductsPage({
    searchParams
}: {
    searchParams: Promise<{ page?: string, q?: string }>
}) {
    return (
        <FadeIn className="p-5 rounded-xl bg-card border border-border shadow-xs flex flex-col gap-5">
            {/* search & add (Admin, Staff) */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <Suspense
                    fallback={
                        <div className="h-9.5 w-full sm:w-72 rounded-xl bg-muted animate-pulse" />
                    }
                >
                    <Search placeholder="Search for a product..." />
                </Suspense>

                <Link
                    href="/dashboard/products/add"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity shadow-xs shrink-0"
                >
                    <MdAddShoppingCart className="text-lg" />
                    <span>Add New Product</span>
                </Link>
            </div>

            {/* products table & pagination */}
            <Suspense
                fallback={
                    <div className="h-64 w-full rounded-xl bg-muted/40 animate-pulse" />
                }
            >
                <ProductsListSection searchParams={searchParams} />
            </Suspense>
        </FadeIn>
    )
}