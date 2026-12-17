
import { FadeIn } from "@/app/components/MotionPrimitives";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { MdArrowBack, MdAttachMoney, MdCalendarToday, MdCategory, MdInventory2, MdLockOutline, MdPerson } from "react-icons/md";
import UpdateProductForm from "./UpdateProductForm";
import { notFound } from "next/navigation";
import { fetchProductById } from "@/app/lib/data";
import { auth } from "@/auth";


export const metadata: Metadata = {
    title: "Vortex Admin - Product Details",
};

async function SingleProductContent({ params }: { params: Promise<{ id: string }> }) {

    const { id } = await params;
    const [product, session] = await Promise.all([
        fetchProductById(id),
        auth(),
    ])

    if (!product) {
        notFound();
    }

    const isAdmin = Boolean(session?.user?.isAdmin);
    const isOwner =
        Boolean(session?.user?.id) && product.createdById === session?.user?.id;
    const canEdit = isAdmin || isOwner;

    const getStockBadge = (stock: number) => {
        if (stock === 0) {
            return {
                label: "Out of Stock",
                style: "bg-danger/15 text-danger",
                dot: "bg-danger",
            };
        }
        if (stock <= 15) {
            return {
                label: `${stock} left (Low)`,
                style: "bg-warning/15 text-warning",
                dot: "bg-warning animate-pulse",
            };
        }
        return {
            label: `${stock} in stock`,
            style: "bg-success/15 text-success",
            dot: "bg-success",
        };
    };

    const stockInfo = getStockBadge(product.stock);

    const formatAmount = (value: number) =>
        new Intl.NumberFormat("en-US", {
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(value) || 0);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* left side */}
            <div className="lg:col-span-4 p-5 rounded-xl bg-card border border-border shadow-xs flex flex-col items-center text-center gap-4">
                <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-primary/30 bg-muted flex items-center justify-center shadow-sm">
                    {product.img ? (
                        <Image
                            src={product.img}
                            alt={product.title}
                            fill
                            sizes="112px"
                            priority
                            className="object-cover"
                        />
                    ) : (
                        <MdInventory2 className="text-5xl text-primary" />
                    )}
                </div>

                <div>
                    <h2 className="text-lg font-bold text-foreground">{product.title}</h2>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                        ID: #{product.id}
                    </p>
                </div>

                {/* stock, price */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold bg-primary/15 text-primary">
                        <MdAttachMoney className="text-sm" />
                        {formatAmount(product.price)}
                    </span>

                    <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${stockInfo.style}`}
                    >
                        <span className={`w-1.5 h-1.5 rounded-full ${stockInfo.dot}`} />
                        {stockInfo.label}
                    </span>
                </div>

                {/* other info */}
                <div className="w-full border-t border-border pt-4 flex flex-col gap-2.5 text-left text-xs text-muted-foreground">
                    <div className="flex items-center gap-2 capitalize">
                        <MdCategory className="text-base text-primary shrink-0" />
                        <span>Category: {product.cat}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MdPerson className="text-base text-primary shrink-0" />
                        <span>Created by: {product.createdByUsername || "System"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MdCalendarToday className="text-base text-primary shrink-0" />
                        <span>Added on {product.createdAt}</span>
                    </div>
                </div>
            </div>

            {/* right side */}
            <div className="lg:col-span-8 p-5 sm:p-6 rounded-xl bg-card border border-border shadow-xs flex flex-col gap-5">
                {canEdit ? (
                    <>
                        <div className="border-b border-border pb-4">
                            <h3 className="text-base font-bold text-foreground">
                                Edit Product Details
                            </h3>
                            <p className="text-xs text-muted-foreground mt-0.5">
                                Modify product specifications, pricing, or inventory levels.
                            </p>
                        </div>

                        <UpdateProductForm product={product} />
                    </>
                ) : (
                    <>
                        <div className="border-b border-border pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-bold text-foreground">
                                    Product Specifications
                                </h3>
                                <p className="text-xs text-muted-foreground mt-0.5">
                                    Read-only view for inventory items created by other team members.
                                </p>
                            </div>

                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted text-muted-foreground border border-border w-fit">
                                <MdLockOutline className="text-sm text-warning" />
                                <span>View Only</span>
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div className="p-3.5 rounded-xl bg-background border border-border">
                                <span className="text-xs text-muted-foreground block mb-1">
                                    Color
                                </span>
                                <span className="font-medium text-foreground">
                                    {product.color || "Not specified"}
                                </span>
                            </div>

                            <div className="p-3.5 rounded-xl bg-background border border-border">
                                <span className="text-xs text-muted-foreground block mb-1">
                                    Size / Variant
                                </span>
                                <span className="font-medium text-foreground">
                                    {product.size || "Not specified"}
                                </span>
                            </div>

                            <div className="p-4 rounded-xl bg-background border border-border sm:col-span-2">
                                <span className="text-xs text-muted-foreground block mb-1.5">
                                    Full Description
                                </span>
                                <p className="text-foreground leading-relaxed whitespace-pre-line">
                                    {product.desc}
                                </p>
                            </div>
                        </div>

                        <div className="flex justify-end pt-2">
                            <Link
                                href="/dashboard/products"
                                className="px-4 py-2 rounded-xl text-xs font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors"
                            >
                                Back to Products
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default function SingleProductPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    return (
        <FadeIn className="flex flex-col gap-5">
            {/* header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-lg font-bold text-foreground">Product Details</h1>
                    <p className="text-xs text-muted-foreground">
                        View and manage individual product inventory and details.
                    </p>
                </div>

                <Link
                    href="/dashboard/products"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-card hover:bg-muted text-foreground border border-border transition-colors shadow-xs"
                >
                    <MdArrowBack className="text-sm" />
                    <span>Back to Products</span>
                </Link>
            </div>

            <Suspense
                fallback={
                    <div className="h-96 w-full rounded-xl bg-card border border-border animate-pulse" />
                }
            >
                <SingleProductContent params={params} />
            </Suspense>
        </FadeIn>
    );
}