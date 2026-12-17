"use server";

import { auth } from "@/auth";
import { connectToDB } from "../db";
import { Product } from "../models/Product";
import { revalidatePath } from "next/cache";
import { isValidObjectId } from "mongoose";


export interface ProductFormInput {
    title: string;
    desc: string;
    price: number | string;
    stock: number | string;
    cat: "laptops" | "phones" | "audio" | "accessories";
    color?: string;
    size?: string;
    img?: string;
}

export interface UpdateProductInput extends ProductFormInput {
    id: string;
}

type ProductCategory = ProductFormInput["cat"];

type NormalizedProductInput = {
    title: string;
    desc: string;
    price: number;
    stock: number;
    cat: ProductCategory;
    color: string;
    size: string;
    img: string;
};

type ActionResult =
    | { success: true }
    | { success: false; error: string };

const PRODUCT_CATEGORIES: ProductCategory[] = [
    "laptops",
    "phones",
    "audio",
    "accessories",
];

const PRODUCT_PATH = "/dashboard/products";
const DASHBOARD_PATH = "/dashboard";

// Escape special Regex characters
function escapeRegex(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Validate & normalize product data
function validateProductInput(
    data: ProductFormInput
):
    | { success: true; data: NormalizedProductInput }
    | { success: false; error: string } {

    if (!data || typeof data !== "object") {
        return { success: false, error: "Invalid product data." };
    }

    if (typeof data.title !== "string" || !data.title.trim()) {
        return { success: false, error: "Product title is required." };
    }

    if (typeof data.desc !== "string" || !data.desc.trim()) {
        return { success: false, error: "Product description is required." };
    }

    const title = data.title.trim();
    const desc = data.desc.trim();

    if (
        typeof data.cat !== "string" ||
        !PRODUCT_CATEGORIES.includes(data.cat as ProductCategory)
    ) {
        return { success: false, error: "Invalid product category." };
    }

    // Reject empty numeric inputs
    if (
        data.price === "" ||
        data.stock === "" ||
        data.price === null ||
        data.stock === null
    ) {
        return { success: false, error: "Price and stock are required." };
    }

    const price = Number(data.price);
    const stock = Number(data.stock);

    if (!Number.isFinite(price) || price < 0) {
        return { success: false, error: "Price must be a valid positive number." };
    }

    if (!Number.isSafeInteger(stock) || stock < 0) {
        return { success: false, error: "Stock must be a valid non-negative integer." };
    }

    return {
        success: true,
        data: {
            title,
            desc,
            price,
            stock,
            cat: data.cat,
            color: typeof data.color === "string" ? data.color.trim() : "",
            size: typeof data.size === "string" ? data.size.trim() : "",
            img: typeof data.img === "string" ? data.img.trim() : "",
        },
    };
}

// Check if a product title already exists
async function isDuplicateTitle(
    title: string,
    excludeId?: string
): Promise<boolean> {

    const filter: Record<string, unknown> = {
        title: {
            $regex: `^${escapeRegex(title)}$`,
            $options: "i",
        },
    };
    // not include the id of current product
    if (excludeId) {
        filter._id = { $ne: excludeId };
    }

    const existingProduct = await Product.exists(filter);

    return Boolean(existingProduct);
}

// Revalidate dashboard pages
function refreshProductPages(id?: string) {
    revalidatePath(PRODUCT_PATH);

    if (id) {
        revalidatePath(`${PRODUCT_PATH}/${id}`);
    }

    revalidatePath(DASHBOARD_PATH);
}

// CREATE PRODUCT
export async function addProduct(
    data: ProductFormInput
): Promise<ActionResult> {

    try {
        //authentication
        const session = await auth();

        if (!session?.user?.id) {
            return {
                success: false,
                error: "Unauthorized: You must be signed in.",
            };
        }

        //Validate input
        const validation = validateProductInput(data);

        if (!validation.success) {
            return {
                success: false,
                error: validation.error,
            };
        }

        const productData = validation.data;

        await connectToDB();

        //Check duplicate title
        if (await isDuplicateTitle(productData.title)) {
            return {
                success: false,
                error: "A product with this title already exists.",
            };
        }

        //Create product
        await Product.create({
            ...productData,
            createdBy: session.user.id,
        });

        //Refresh pages (product & dashboard)
        refreshProductPages();

        return { success: true };

    } catch (error) {
        console.error("Failed to create product:", error);

        return {
            success: false,
            error: "Failed to create product. Please try again.",
        };
    }
}

// UPDATE PRODUCT
export async function updateProduct(
    data: UpdateProductInput
): Promise<ActionResult> {

    try {
        //Authentication
        const session = await auth();

        if (!session?.user?.id) {
            return {
                success: false,
                error: "Unauthorized: Please sign in first.",
            };
        }

        //Validate ID
        if (!data?.id || !isValidObjectId(data.id)) {
            return {
                success: false,
                error: "Invalid product ID.",
            };
        }

        //Validate input
        const validation = validateProductInput(data);

        if (!validation.success) {
            return {
                success: false,
                error: validation.error,
            };
        }

        const productData = validation.data;

        await connectToDB();

        const targetProduct = await Product.findById(data.id);
        if (!targetProduct) {
            return {
                success: false,
                error: "Product not found.",
            };
        }

        //Check permissions
        const isAdmin = Boolean(session.user.isAdmin);
        const isOwner =
            String(targetProduct.createdBy) === session.user.id;

        if (!isAdmin && !isOwner) {
            return {
                success: false,
                error: "Permission denied: You can only edit products you created.",
            };
        }

        if (await isDuplicateTitle(productData.title, data.id)) {
            return {
                success: false,
                error: "Another product already uses this title.",
            };
        }

        //Update product
        await Product.findByIdAndUpdate(
            data.id,
            { $set: productData },
            {
                runValidators: true,
            }
        );

        // 9. Refresh pages
        refreshProductPages(data.id);

        return { success: true };

    } catch (error) {
        console.error("Failed to update product:", error);

        return {
            success: false,
            error: "Failed to update product. Please try again.",
        };
    }
}

// DELETE PRODUCT
export async function deleteProduct(
    productId: string
): Promise<ActionResult> {

    try {
        //Authentication and authorization
        const session = await auth();

        if (!session?.user?.id || !session.user.isAdmin) {
            return {
                success: false,
                error: "Unauthorized: Only administrators can delete products.",
            };
        }

        //Validate ID
        if (!productId || !isValidObjectId(productId)) {
            return {
                success: false,
                error: "Invalid product ID.",
            };
        }

        await connectToDB();

        // Delete product
        const deletedProduct = await Product.findByIdAndDelete(productId);

        if (!deletedProduct) {
            return {
                success: false,
                error: "Product not found.",
            };
        }

        //Refresh pages
        refreshProductPages(productId);

        return { success: true };

    } catch (error) {
        console.error("Failed to delete product:", error);

        return {
            success: false,
            error: "Failed to delete product. Please try again.",
        };
    }
}
