import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { authConfig } from "./auth.config";

import { connectToDB } from "./app/lib/db";
import { ensureDemoUsers } from "./app/lib/seed";
import { User } from "./app/lib/models/User";

export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            name: "Credentials",
            credentials: {
                username: { label: "Username", type: "text" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.username || !credentials?.password) {
                    return null;
                }

                const username = String(credentials.username).trim();
                const password = String(credentials.password);

                // 1. check to staff, admin
                await connectToDB();
                await ensureDemoUsers();

                // 2. find user by username
                const user = await User.findOne({ username });
                if (!user) {
                    throw new Error("Invalid username or password.");
                }

                // 3. (Active) or (Passive)
                if (!user.isActive) {
                    throw new Error("Your account is suspended. Contact an administrator.");
                }

                // 4. password
                const isPasswordCorrect = await bcrypt.compare(password, user.password);
                if (!isPasswordCorrect) {
                    throw new Error("Invalid username or password.");
                }

                // 5. return user info
                return {
                    id: user._id.toString(),
                    username: user.username,
                    email: user.email,
                    name: user.username,
                    image: user.img || null,
                    isAdmin: user.isAdmin,
                };
            },
        }),
    ],
});