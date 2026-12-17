"use server";

import { auth } from "@/auth";
import { connectToDB } from "../db";
import { User } from "../models/User";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";


export interface AddUserInput {
    username: string;
    email: string;
    password: string;
    phone?: string;
    isAdmin: string;
    isActive: string;
    address?: string;
}

export interface UpdateUserInput {
    id: string;
    username: string;
    email: string;
    password?: string;
    phone?: string;
    isAdmin: string;
    isActive: string;
    address?: string;
}

export async function addUser(data: AddUserInput) {
    try {

        const session = await auth();
        if (!session?.user.isAdmin) {
            return {
                success: false,
                error: "Unauthorized: Only administrators can create users.",
            };
        }

        await connectToDB();

        const username = data.username.trim();
        const email = data.email.trim().toLowerCase();

        const existingUser = await User.findOne({
            $or: [{ username }, { email }],
        })

        if (existingUser) {
            if (existingUser.username === username) {
                return { success: false, error: "This username is already taken." };
            }
            return { success: false, error: "This email address is already registered." };
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(data.password, salt);

        await User.create({
            username,
            email,
            password: hashedPassword,
            phone: data.phone?.trim() || "",
            isAdmin: data.isAdmin === "true",
            isActive: data.isActive === "true",
            address: data.address?.trim() || "",
        })
        // refresh users
        revalidatePath("/dashboard/users");
        return { success: true };

    } catch (error) {
        console.error("Failed to create user:", error);
        return {
            success: false,
            error: "Failed to create user. Please try again.",
        };
    }
}

export async function updateUser(data: UpdateUserInput) {

    try {
        const session = await auth();
        if (!session?.user?.isAdmin) {
            return {
                success: false,
                error: "Unauthorized: Only administrators can update users.",
            };
        }

        await connectToDB();

        const targetUser = await User.findById(data.id);
        if (!targetUser) {
            return { success: false, error: "User not found." };
        }

        if (targetUser.username === "admin" || targetUser.username === "staff") {
            return {
                success: false,
                error: `Demo protection: The default "${targetUser.username}" account cannot be modified. Create a new user to test editing!`,
            };
        }

        const username = data.username.trim();
        const email = data.email.trim().toLowerCase();

        const duplicateUser = await User.findOne({
            _id: { $ne: data.id },
            $or: [{ username }, { email }],
        })

        if (duplicateUser) {
            if (duplicateUser.username === username) {
                return { success: false, error: "This username is already taken." };
            }
            return { success: false, error: "This email address is already registered." };
        }

        const updateFields: Record<string, unknown> = {
            username,
            email,
            phone: data.phone?.trim() || "",
            isAdmin: data.isAdmin === "true",
            isActive: data.isActive === "true",
            address: data.address?.trim() || "",
        }

        if (data.password && data.password.trim().length > 0) {
            const salt = await bcrypt.genSalt(10);
            updateFields.password = await bcrypt.hash(data.password.trim(), salt);
        }

        await User.findByIdAndUpdate(data.id, updateFields);

        revalidatePath("/dashboard/users");
        revalidatePath(`/dashboard/users/${data.id}`);
        return { success: true };

    } catch (error) {
        console.error("Failed to update user:", error);
        return {
            success: false,
            error: "Failed to update user. Please try again.",
        };
    }
}

export async function deleteUser(userID: string) {
    try {
        const session = await auth();
        if (!session?.user?.isAdmin) {
            return {
                success: false,
                error: "Unauthorized: Only administrators can delete users.",
            };
        }

        await connectToDB();

        const targetUser = await User.findById(userID);
        if (!targetUser) {
            return { success: false, error: "User not found." };
        }

        if (session.user.id === userID) {
            return {
                success: false,
                error: "You cannot delete your own active account.",
            };
        }

        if (targetUser.username === "admin" || targetUser.username === "staff") {
            return {
                success: false,
                error: `Demo protection: The default "${targetUser.username}" account cannot be deleted. Create a new user to test deletion!`,
            };
        }

        await User.findByIdAndDelete(userID);

        revalidatePath("/dashboard/users");
        revalidatePath("/dashboard");
        return { success: true };

    } catch (error) {
        console.error("Failed to delete user:", error);
        return {
            success: false,
            error: "Failed to delete user. Please try again.",
        };
    }
}
