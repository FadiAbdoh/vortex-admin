
import { FadeIn } from "@/app/components/MotionPrimitives";
import { Metadata } from "next";
import Link from "next/link";
import { MdArrowBack } from "react-icons/md";
import AddProductForm from "./AddProductForm";

export const metadata: Metadata = {
    title: "Vortex Admin - Add New Product",
};

export default function page() {
    return (
        <FadeIn className="p-5 sm:p-6 rounded-xl bg-card border border-border shadow-xs flex flex-col gap-6">
            {/* header */}
            <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                    <h1 className="text-lg font-bold text-foreground">Add New Product</h1>
                    <p className="text-xs text-muted-foreground mt-0.5">
                        Add a new item to your inventory with pricing and stock details.
                    </p>
                </div>

                <Link
                    href="/dashboard/products"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted hover:bg-muted/80 text-foreground border border-border transition-colors"
                >
                    <MdArrowBack className="text-sm" />
                    <span>Back to Products</span>
                </Link>
            </div>

            <AddProductForm />
        </FadeIn>
    )
}