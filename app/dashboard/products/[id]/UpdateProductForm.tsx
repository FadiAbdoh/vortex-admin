"use client";

import { updateProduct } from "@/app/lib/actions/productActions";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { MdErrorOutline, MdSave } from "react-icons/md";

export type ProductCategory =
    | "laptops"
    | "phones"
    | "audio"
    | "accessories";

export interface UpdateProductFormValues {
    title: string;
    cat: ProductCategory;
    price: number;
    stock: number;
    color?: string;
    size?: string;
    desc: string;
}

export interface SingleProductData {
    id: string;
    title: string;
    cat: ProductCategory;
    price: number;
    stock: number;
    color?: string;
    size?: string;
    desc: string;
    img?: string;
    createdById?: string | null;
    createdByUsername?: string;
    createdAt: string;
}

export default function UpdateProductForm({ product }: { product: SingleProductData }) {
    const router = useRouter();
    const [serverError, setServerError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<UpdateProductFormValues>({
        defaultValues: {
            title: product.title,
            cat: product.cat,
            price: product.price,
            stock: product.stock,
            color: product.color || "",
            size: product.size || "",
            desc: product.desc,
        },
    });

    const currentValues = useWatch({ control });

    const hasActualChanges =
        (currentValues.title ?? product.title).trim() !== product.title ||
        (currentValues.cat ?? product.cat) !== product.cat ||
        Number(currentValues.price ?? product.price) !== Number(product.price) ||
        Number(currentValues.stock ?? product.stock) !== Number(product.stock) ||
        ((currentValues.color ?? product.color) || "").trim() !== (product.color || "") ||
        ((currentValues.size ?? product.size) || "").trim() !== (product.size || "") ||
        (currentValues.desc ?? product.desc).trim() !== product.desc;


    const onSubmit = async (data: UpdateProductFormValues) => {
        setServerError(null);

        const res = await updateProduct({
            id: product.id,
            ...data
        });

        if (!res.success) {
            setServerError(res.error || "Failed to update product.");
            return;
        }

        router.push("/dashboard/products");
        router.refresh();
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
            {serverError && (
                <div className="md:col-span-2 p-3.5 rounded-xl bg-danger/15 border border-danger/30 text-danger text-xs font-medium flex items-center gap-2">
                    <MdErrorOutline className="text-base shrink-0" />
                    <span>{serverError}</span>
                </div>
            )}

            {/* Product Title */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="title"
                    className="text-xs font-semibold text-foreground"
                >
                    Product Title <span className="text-danger">*</span>
                </label>
                <input
                    type="text"
                    id="title"
                    {...register("title", {
                        required: "Product title is required",
                        validate: (value) =>
                            value.trim().length >= 2 ||
                            "Title must be at least 2 characters",
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground focus:outline-none focus:ring-2 transition-all ${errors.title
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.title && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.title.message}
                    </span>
                )}
            </div>
            {/* Category */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="cat"
                    className="text-xs font-semibold text-foreground"
                >
                    Category <span className="text-danger">*</span>
                </label>
                <select
                    id="cat"
                    {...register("cat", {
                        required: "Please select a category",
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground focus:outline-none focus:ring-2 transition-all cursor-pointer ${errors.cat
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                >
                    <option value="laptops">Laptops & Computers</option>
                    <option value="phones">Smartphones & Tablets</option>
                    <option value="audio">Audio & Headphones</option>
                    <option value="accessories">Accessories & Peripherals</option>
                </select>
                {errors.cat && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.cat.message}
                    </span>
                )}
            </div>
            {/* Price */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="price"
                    className="text-xs font-semibold text-foreground"
                >
                    Price ($) <span className="text-danger">*</span>
                </label>
                <input
                    type="number"
                    id="price"
                    step="0.01"
                    {...register("price", {
                        required: "Price is required",
                        valueAsNumber: true,
                        min: {
                            value: 0.01,
                            message: "Price must be greater than $0",
                        },
                        validate: (value) =>
                            Number.isFinite(value) || "Please enter a valid price",
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground focus:outline-none focus:ring-2 transition-all ${errors.price
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.price && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.price.message}
                    </span>
                )}
            </div>
            {/* Stock */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="stock"
                    className="text-xs font-semibold text-foreground"
                >
                    Stock Quantity <span className="text-danger">*</span>
                </label>
                <input
                    type="number"
                    id="stock"
                    step="1"
                    {...register("stock", {
                        required: "Stock quantity is required",
                        valueAsNumber: true,
                        min: {
                            value: 0,
                            message: "Stock cannot be negative",
                        },
                        validate: (val) =>
                            Number.isInteger(val) || "Stock must be a whole number",
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground focus:outline-none focus:ring-2 transition-all ${errors.stock
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.stock && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.stock.message}
                    </span>
                )}
            </div>
            {/* Color */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="color"
                    className="text-xs font-semibold text-foreground"
                >
                    Color
                </label>
                <input
                    type="text"
                    id="color"
                    placeholder="e.g. Space Black, Silver"
                    {...register("color", {
                        validate: (value) => {
                            if (!value) return true;
                            return value.trim().length > 0 || "Color cannot be empty or spaces only";
                        }
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${errors.color
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.color && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.color.message}
                    </span>
                )}
            </div>
            {/* Size */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="size"
                    className="text-xs font-semibold text-foreground"
                >
                    Size / Variant
                </label>
                <input
                    type="text"
                    id="size"
                    placeholder="e.g. 16-inch, 512GB"
                    {...register("size", {
                        validate: (value) => {
                            if (!value) return true;
                            return value.trim().length > 0 || 'Size cannot be empty or spaces only'
                        }
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${errors.size
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.size && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.size.message}
                    </span>
                )}
            </div>
            {/* Description */}
            <div className="flex flex-col gap-1.5 md:col-span-2">
                <label
                    htmlFor="desc"
                    className="text-xs font-semibold text-foreground"
                >
                    Description <span className="text-danger">*</span>
                </label>
                <textarea
                    id="desc"
                    rows={5}
                    {...register("desc", {
                        required: "Product description is required",
                        validate: (value) =>
                            value.trim().length >= 10 ||
                            "Description must be at least 10 characters",
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground focus:outline-none focus:ring-2 transition-all resize-none ${errors.desc
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.desc && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.desc.message}
                    </span>
                )}
            </div>
            {/*  */}
            <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
                <Link
                    href="/dashboard/products"
                    className="px-4 py-2.5 rounded-xl text-sm font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors"
                >
                    Cancel
                </Link>

                <button
                    type="submit"
                    disabled={isSubmitting || !hasActualChanges}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity shadow-xs cursor-pointer disabled:cursor-not-allowed"
                >
                    <MdSave className="text-lg" />
                    <span>{isSubmitting ? "Updating..." : "Update Product"}</span>
                </button>
            </div>
        </form>
    )
}