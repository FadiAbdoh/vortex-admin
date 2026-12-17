
import { fetchLatestProducts } from "@/app/lib/data";
import Image from "next/image";
import Link from "next/link";
import { MdArrowForward, MdInventory2 } from "react-icons/md";

export default async function Transactions() {

    const latestProducts = await fetchLatestProducts(5);
    
    const getStockBadge = (stock: number) => {
        if (stock === 0) {
            return {
                label: "Out of Stock",
                style: "bg-danger/15 text-danger",
            };
        }
        if (stock <= 15) {
            return {
                label: `Low Stock (${stock})`,
                style: "bg-warning/15 text-warning",
            };
        }
        return {
            label: `In Stock (${stock})`,
            style: "bg-success/15 text-success",
        };
    };

    const formatPrice = (value: number) =>
        new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(value) || 0);

    return (
        <div className="p-5 rounded-xl bg-card border border-border shadow-xs">
            {/* Header */}
            <div className="flex items-center justify-between gap-2 mb-5">
                <div>
                    <h2 className="text-lg font-semibold text-foreground">
                        Latest Inventory Activity
                    </h2>
                    <p className="text-xs text-muted-foreground mt-0.5">
                        Recently added products and current stock status
                    </p>
                </div>

                <Link
                    href="/dashboard/products"
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                >
                    <span>View All</span>
                    <MdArrowForward className="text-sm" />
                </Link>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[520px]">
                    <thead>
                        <tr className="border-b border-border text-xs uppercase text-muted-foreground">
                            <th className="py-3 px-2 font-semibold">Product</th>
                            <th className="py-3 px-2 font-semibold">Stock Status</th>
                            <th className="py-3 px-2 font-semibold">Added Date</th>
                            <th className="py-3 px-2 font-semibold text-right">Price</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                        {latestProducts.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={4}
                                    className="py-8 text-center text-muted-foreground text-xs"
                                >
                                    No products available in inventory yet.
                                </td>
                            </tr>
                        ) : (
                            latestProducts.map((item) => {
                                const badge = getStockBadge(item.stock);
                                return (
                                    <tr
                                        key={item.id}
                                        className="group hover:bg-muted/50 transition-colors"
                                    >
                                        <td className="py-3.5 px-2">
                                            <Link
                                                href={`/dashboard/products/${item.id}`}
                                                className="flex items-center gap-3"
                                            >
                                                <div className="relative w-9 h-9 rounded-lg overflow-hidden border border-border bg-muted flex items-center justify-center shrink-0">
                                                    {item.img && item.img !== "/noproduct.jpg" ? (
                                                        <Image
                                                            src={item.img}
                                                            alt={item.title}
                                                            fill
                                                            sizes="36px"
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <MdInventory2 className="text-lg text-primary" />
                                                    )}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                                                        {item.title}
                                                    </span>
                                                    <span className="text-[11px] text-muted-foreground">
                                                        Added by {item.createdByUsername}
                                                    </span>
                                                </div>
                                            </Link>
                                        </td>

                                        <td className="py-3.5 px-2">
                                            <span
                                                className={`px-2.5 py-1 rounded-md text-xs font-medium ${badge.style}`}
                                            >
                                                {badge.label}
                                            </span>
                                        </td>

                                        <td className="py-3.5 px-2 text-muted-foreground text-xs">
                                            {item.createdAt}
                                        </td>

                                        <td className="py-3.5 px-2 font-semibold text-foreground text-right">
                                            {formatPrice(item.price)}
                                        </td>
                                    </tr>
                                )
                            })
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    )
}