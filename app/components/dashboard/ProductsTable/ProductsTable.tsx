"use client";

import { deleteProduct } from "@/app/lib/actions/productActions";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MdDeleteOutline, MdEdit, MdErrorOutline, MdInventory2, MdVisibility, MdWarningAmber } from "react-icons/md";

export interface ProductItem {
    id: string;
    title: string;
    desc: string;
    price: number;
    createdAt: string;
    stock: number;
    img?: string;
    cat?: string;
    createdById?: string | null;
    createdByUsername?: string;
}

interface ProductsTableProps {
    products: ProductItem[];
    currentUserId: string;
    isAdmin: boolean;
}

interface StockBadge {
    label: string,
    style: string,
    dot: string,
}

export default function ProductsTable({
    products,
    currentUserId,
    isAdmin
}: ProductsTableProps) {

    const router = useRouter();
    const [productToDelete, setProductToDelete] = useState<ProductItem | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const getStockBadge = (stock: number): StockBadge => {
        if (stock === 0) return {
            label: "Out of Stock",
            style: "bg-danger/15 text-danger",
            dot: "bg-danger",
        }
        if (stock <= 15) return {
            label: `${stock} left (Low)`,
            style: 'bg-warning/15 text-warning',
            dot: 'bg-warning animate-pulse',
        }
        return {
            label: `${stock} in stock`,
            style: "bg-success/15 text-success",
            dot: "bg-success",
        }
    }

    const formatAmount = (value: number) =>
        new Intl.NumberFormat("en-US", {
            currency: 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(value) || 0);

    const handleConfirmDelete = async () => {
        if (!productToDelete) return;

        setIsDeleting(true);
        setErrorMsg(null);

        const res = await deleteProduct(productToDelete.id);

        setIsDeleting(false);
        setProductToDelete(null);

        if (!res.success) {
            setErrorMsg(res.error || "Failed to delete product.");
            return;
        }

        router.refresh();
    }

    return (
        <div className="flex flex-col gap-3">
            {/* server error*/}
            <AnimatePresence>
                {errorMsg && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="p-3.5 rounded-xl bg-danger/15 border border-danger/30 text-danger text-xs font-medium flex items-center justify-between gap-2"
                    >
                        <div className="flex items-center gap-2">
                            <MdErrorOutline className="text-base shrink-0" />
                            <span>{errorMsg}</span>
                        </div>
                        <button
                            type="button"
                            onClick={() => setErrorMsg(null)}
                            className="text-xs underline hover:opacity-80 cursor-pointer shrink-0"
                        >
                            Dismiss
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[740px]">
                    <thead>
                        <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                            <th className="py-3.5 px-3 font-semibold">Title</th>
                            <th className="py-3.5 px-3 font-semibold">Description</th>
                            <th className="py-3.5 px-3 font-semibold">Price</th>
                            <th className="py-3.5 px-3 font-semibold">Created At</th>
                            <th className="py-3.5 px-3 font-semibold">Stock</th>
                            <th className="py-3.5 px-3 font-semibold text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                        <AnimatePresence mode="popLayout">
                            {products.length === 0 ? (
                                <motion.tr
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <td
                                        colSpan={6}
                                        className="py-10 text-center text-muted-foreground"
                                    >
                                        No products found matching your search.
                                    </td>
                                </motion.tr>
                            ) : (
                                products.map((product, index) => {
                                    const stockInfo = getStockBadge(product.stock);
                                    const isOwner =
                                        Boolean(currentUserId) &&
                                        product.createdById === currentUserId;
                                    const canEdit = isAdmin || isOwner;

                                    return (
                                        <motion.tr
                                            key={product.id}
                                            layout
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.97 }}
                                            transition={{
                                                duration: 0.3,
                                                delay: index * 0.05,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className="group hover:bg-muted/50 transition-colors"
                                        >
                                            <td className="py-3.5 px-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="relative w-10 h-10 rounded-lg overflow-hidden border border-border bg-muted flex items-center justify-center shrink-0">
                                                        {product.img && product.img !== "/noproduct.jpg" ? (
                                                            <Image
                                                                src={product.img}
                                                                alt={`${product.title}'s image`}
                                                                fill
                                                                sizes="40px"
                                                                className="object-cover"
                                                            />
                                                        ) : (
                                                            <MdInventory2 className="text-xl text-primary" />
                                                        )}
                                                    </div>
                                                    <div className="flex flex-col">
                                                        <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                                            {product.title}
                                                        </span>
                                                        <div className="flex items-center gap-1.5 mt-0.5">
                                                            <span className="text-[11px] text-muted-foreground">
                                                                by {product.createdByUsername || "System"}
                                                            </span>
                                                            {isOwner && !isAdmin && (
                                                                <span className="px-1.5 py-0.2 rounded text-[10px] font-medium bg-primary/15 text-primary">
                                                                    Yours
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-3 text-muted-foreground max-w-[220px]">
                                                <p className="truncate" title={product.desc}>
                                                    {product.desc}
                                                </p>
                                            </td>
                                            <td className="py-3.5 px-3 font-semibold text-foreground">
                                                ${formatAmount(product.price)}
                                            </td>
                                            <td className="py-3.5 px-3 text-muted-foreground text-xs">
                                                {product.createdAt}
                                            </td>
                                            <td className="py-3.5 px-3">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${stockInfo.style}`}
                                                >
                                                    <span
                                                        className={`w-1.5 h-1.5 rounded-full ${stockInfo.dot}`}
                                                    />
                                                    {stockInfo.label}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-3">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/dashboard/products/${product.id}`}>
                                                        <motion.button
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${canEdit
                                                                    ? "bg-success/15 text-success hover:bg-success hover:text-white"
                                                                    : "bg-muted text-muted-foreground hover:text-foreground"
                                                                }`}
                                                        >
                                                            {canEdit ? (
                                                                <>
                                                                    <MdEdit className="text-sm" />
                                                                    <span>Edit</span>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <MdVisibility className="text-sm" />
                                                                    <span>View</span>
                                                                </>
                                                            )}
                                                        </motion.button>
                                                    </Link>

                                                    {isAdmin && (
                                                        <motion.button
                                                            type="button"
                                                            onClick={() => {
                                                                setErrorMsg(null);
                                                                setProductToDelete(product);
                                                            }}
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-danger/15 text-danger hover:bg-danger hover:text-white transition-colors cursor-pointer"
                                                        >
                                                            <MdDeleteOutline className="text-sm" />
                                                            <span>Delete</span>
                                                        </motion.button>
                                                    )}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            {/* admin  only */}
            <AnimatePresence>
                {productToDelete && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="w-full max-w-md p-6 rounded-2xl bg-card border border-border shadow-xl flex flex-col gap-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-xl bg-danger/15 text-danger">
                                    <MdWarningAmber className="text-2xl" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-foreground">
                                        Delete Product
                                    </h3>
                                    <p className="text-xs text-muted-foreground">
                                        This action cannot be undone.
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm text-muted-foreground">
                                Are you sure you want to permanently delete{" "}
                                <span className="font-semibold text-foreground">
                                    {productToDelete.title}
                                </span>
                                ?
                            </p>

                            <div className="flex items-center justify-end gap-2.5 pt-2">
                                <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={() => setProductToDelete(null)}
                                    className="px-4 py-2 rounded-xl text-xs font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors cursor-pointer disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={handleConfirmDelete}
                                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-danger text-white hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                                >
                                    {isDeleting ? "Deleting..." : "Yes, Delete Product"}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    )
}