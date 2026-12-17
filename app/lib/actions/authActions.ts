"use server"

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth"


export async function authenticate(username: string, password: string) {
    try {
        await signIn('credentials', {
            username,
            password,
            redirect: false,
        });
        return { success: true }
    } catch (error) {
        if (error instanceof AuthError) {
            return {
                success: false,
                error: "Invalid username or password.",
            };
        }
        throw error;
    }
}

export async function logoutAction() {
    await signOut({ redirectTo: "/" });
}