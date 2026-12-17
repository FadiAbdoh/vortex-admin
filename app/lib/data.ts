import "server-only";

import { connection } from "next/server";
import mongoose from "mongoose";

import { UserItem } from "../components/dashboard/UsersTable/UsersTable";
import { ProductItem } from "../components/dashboard/ProductsTable/ProductsTable";
import { SingleUserData } from "../dashboard/users/[id]/UpdateUserForm";
import { SingleProductData } from "../dashboard/products/[id]/UpdateProductForm";

import { connectToDB } from "./db";
import { User } from "./models/User";
import { Product } from "./models/Product";
import { CategoryChartItem, DashboardCardsStats, LatestProductItem } from "./types/dashboard";

// Types & Helpers
type PopulatedCreator = {
    _id: mongoose.Types.ObjectId;
    username: string;
};

function escapeRegex(value: string) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getSafePagination(page: number, itemsPerPage: number) {
    const safePage = Number.isFinite(page)
        ? Math.max(1, Math.floor(page))
        : 1;

    const safeLimit = Number.isFinite(itemsPerPage)
        ? Math.min(100, Math.max(1, Math.floor(itemsPerPage)))
        : 5;

    return {
        safePage,
        safeLimit,
        skip: safeLimit * (safePage - 1),
    };
}

function formatDate(date?: Date | null) {
    return date
        ? new Date(date).toLocaleDateString("en-GB").replace(/\//g, ".")
        : "N/A";
}

function extractCreator(createdBy: unknown) {
    if (
        createdBy &&
        typeof createdBy === "object" &&
        "_id" in createdBy &&
        "username" in createdBy
    ) {
        const creator = createdBy as PopulatedCreator;
        return {
            createdById: creator._id.toString(),
            createdByUsername: creator.username,
        };
    }

    return {
        createdById: null,
        createdByUsername: "System",
    };
}

export async function fetchUsers(
    q: string,
    page: number,
    itemsPerPage: number = 5
): Promise<{ count: number; users: UserItem[] }> {
    try {
        await connection();
        await connectToDB();

        const { safeLimit, skip } = getSafePagination(page, itemsPerPage);

        const escapedQuery = escapeRegex((q ?? "").trim());

        const filter = escapedQuery
            ? {
                $or: [
                    { username: { $regex: escapedQuery, $options: "i" } },
                    { email: { $regex: escapedQuery, $options: "i" } },
                ],
            }
            : {};

        const [count, rawUsers] = await Promise.all([
            User.countDocuments(filter),

            User.find(filter)
                .sort({ createdAt: -1, _id: -1 })
                .limit(safeLimit)
                .skip(skip)
                .lean(),
        ]);

        const users: UserItem[] = rawUsers.map((user) => ({
            id: user._id.toString(),
            username: user.username,
            email: user.email,
            img: user.img || "/noavatar.png",
            createdAt: formatDate(user.createdAt),
            isAdmin: Boolean(user.isAdmin),
            isActive: Boolean(user.isActive),
        }));

        return { count, users };
    } catch (error) {
        console.error("Failed to fetch users:", error);
        throw new Error("Failed to fetch users.");
    }
}

export async function fetchUserById(
    id: string
): Promise<SingleUserData | null> {
    try {
        await connection();

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        await connectToDB();

        const user = await User.findById(id).lean();

        if (!user) {
            return null;
        }

        return {
            id: user._id.toString(),
            username: user.username,
            email: user.email,
            phone: user.phone || "",
            address: user.address || "",
            img: user.img || "/noavatar.png",
            isAdmin: Boolean(user.isAdmin),
            isActive: Boolean(user.isActive),
            createdAt: formatDate(user.createdAt),
        };
    } catch (error) {
        console.error("Failed to fetch user by ID:", error);
        throw new Error("Failed to fetch user.");
    }
}

export async function fetchProducts(
    query: string,
    page: number,
    itemsPerPage: number = 5
): Promise<{ count: number; products: ProductItem[] }> {
    try {
        await connection();
        await connectToDB();

        const { safeLimit, skip } = getSafePagination(page, itemsPerPage);

        const escapedQuery = escapeRegex((query ?? "").trim());

        let filter: Record<string, unknown> = {};

        if (escapedQuery) {
            const matchingUsers = await User.find({
                username: {
                    $regex: escapedQuery,
                    $options: "i",
                },
            })
                .select("_id")
                .lean();

            const matchingUserIds = matchingUsers.map((user) => user._id);

            filter = {
                $or: [
                    {
                        title: {
                            $regex: escapedQuery,
                            $options: "i",
                        },
                    },
                    {
                        desc: {
                            $regex: escapedQuery,
                            $options: "i",
                        },
                    },
                    {
                        cat: {
                            $regex: escapedQuery,
                            $options: "i",
                        },
                    },
                    ...(matchingUserIds.length > 0
                        ? [{ createdBy: { $in: matchingUserIds } }]
                        : []),
                ],
            };
        }

        const [count, rawProducts] = await Promise.all([
            Product.countDocuments(filter),

            Product.find(filter)
                .populate("createdBy", "username")
                .sort({ createdAt: -1, _id: -1 })
                .limit(safeLimit)
                .skip(skip)
                .lean(),
        ]);

        const products: ProductItem[] = rawProducts.map((product) => {
            const { createdById, createdByUsername } = extractCreator(
                product.createdBy
            );

            return {
                id: product._id.toString(),
                title: product.title,
                desc: product.desc,
                price: product.price,
                stock: product.stock,
                img: product.img || "/noproduct.jpg",
                cat: product.cat,
                createdById,
                createdByUsername,
                createdAt: formatDate(product.createdAt),
            };
        });

        return { count, products };
    } catch (error) {
        console.error("Failed to fetch products:", error);
        throw new Error("Failed to fetch products.");
    }
}

export async function fetchProductById(
    id: string
): Promise<SingleProductData | null> {
    try {
        await connection();

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }

        await connectToDB();

        const product = await Product.findById(id)
            .populate("createdBy", "username")
            .lean();

        if (!product) {
            return null;
        }

        const { createdById, createdByUsername } = extractCreator(
            product.createdBy
        );

        return {
            id: product._id.toString(),
            title: product.title,
            cat: product.cat,
            price: product.price,
            stock: product.stock,
            color: product.color || "",
            size: product.size || "",
            desc: product.desc,
            img: product.img || "",
            createdById,
            createdByUsername,
            createdAt: formatDate(product.createdAt),
        };
    } catch (error) {
        console.error("Failed to fetch product by ID:", error);
        throw new Error("Failed to fetch product.");
    }
}

export async function fetchDashboardCardsStats(): Promise<DashboardCardsStats> {

    try {

        await connection();
        await connectToDB();

        const [totalUsers, activeUsers, productStats] = await Promise.all([
            User.countDocuments(),
            User.countDocuments({ isActive: true }),
            Product.aggregate([
                {
                    $group: {
                        _id: null,
                        totalProducts: { $sum: 1 },
                        totalStock: { $sum: "$stock" },
                        inventoryValue: {
                            $sum: { $multiply: ["$price", "$stock"] }
                        },
                        lowStockCount: {
                            $sum: {
                                $cond: [{ $lte: ["$stock", 15] }, 1, 0],
                            }
                        }
                    }
                }
            ])
        ])

        const stats = productStats[0] || {
            totalProducts: 0,
            totalStock: 0,
            inventoryValue: 0,
            lowStockCount: 0,
        }

        return {
            totalUsers,
            activeUsers,
            totalProducts: stats.totalProducts,
            totalStock: stats.totalStock,
            lowStockCount: stats.lowStockCount,
            inventoryValue: stats.inventoryValue
        }

    } catch (error) {
        console.error("Failed to fetch dashboard card stats:", error);
        return {
            totalUsers: 0,
            activeUsers: 0,
            totalProducts: 0,
            totalStock: 0,
            lowStockCount: 0,
            inventoryValue: 0,
        };
    }

}

const categoryLabels: Record<string, string> = {
    laptops: "Laptops",
    phones: "Phones",
    audio: "Audio",
    accessories: "Accessories",
};

const orderedKeys = [
    "laptops",
    "phones",
    "audio",
    "accessories",
];

export async function fetchCategoryChartData(): Promise<CategoryChartItem[]> {
    try {

        await connection();
        await connectToDB();

        const aggregated = await Product.aggregate<{
            _id: string;
            stock: number;
            products: number;
        }>([
            {
                $group: {
                    _id: "$cat",
                    stock: { $sum: "$stock" },
                    products: { $sum: 1 },
                }
            }
        ])

        const statsMap = new Map(
            aggregated.map((item) => [
                item._id,
                {
                    stock: item.stock ?? 0,
                    products: item.products ?? 0,
                },
            ])
        );

        return orderedKeys.map((key) => {
            const stats = statsMap.get(key);
            return {
                name: categoryLabels[key] ?? key,
                stock: stats?.stock ?? 0,
                products: stats?.products ?? 0,
            };
        });

    } catch (error) {
        console.error("Failed to fetch category chart data:", error);
        throw new Error("Failed to fetch category chart data.");
    }
}

export async function fetchLatestProducts(limit: number = 5): Promise<LatestProductItem[]> {
    try {
        await connection();
        await connectToDB();

        const safeLimit = Number.isFinite(limit)
            ? Math.min(20, Math.max(1, Math.floor(limit)))
            : 5;

        const rawProducts = await Product.find()
            .select("title price stock img createdBy createdAt")
            .populate("createdBy", "username")
            .sort({ createdAt: -1, _id: -1 })
            .limit(safeLimit)
            .lean();

        return rawProducts.map((product) => {
            const { createdByUsername } = extractCreator(
                product.createdBy
            );

            return {
                id: product._id.toString(),
                title: product.title,
                price: product.price,
                stock: product.stock,
                img: product.img || "",
                createdByUsername,
                createdAt: formatDate(product.createdAt),
            };
        });

    } catch (error) {
        console.error("Failed to fetch latest products:", error);
        throw new Error("Failed to fetch latest products.");
    }
}