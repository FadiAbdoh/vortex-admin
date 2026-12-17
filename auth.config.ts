import type { NextAuthConfig } from "next-auth";

export const authConfig = {
    pages: {
        signIn: "/login",
    },
    callbacks: {
        // 1. id ,username و isAdmin (JWT)
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id;
                token.username = user.username;
                token.isAdmin = user.isAdmin;
            }
            return token;
        },
        // 2. data from (Token) to (Session)
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string;
                session.user.username = token.username as string;
                session.user.isAdmin = Boolean(token.isAdmin);
            }
            return session;
        },
        // 3. protecting pages (RBAC)
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = Boolean(auth?.user);
            const isAdmin = Boolean(auth?.user?.isAdmin);
            const pathname = nextUrl.pathname;

            const isOnDashboard = pathname.startsWith("/dashboard");
            const isOnAdminRoute =
                pathname.startsWith("/dashboard/users") ||
                pathname.startsWith("/dashboard/revenue");
            const isOnLogin = pathname === "/login";

            if (isOnDashboard) {
                if (!isLoggedIn) return false; // /login

                if (isOnAdminRoute && !isAdmin) {
                    return Response.redirect(new URL("/dashboard", nextUrl));
                }

                return true;
            }

            if (isLoggedIn && isOnLogin) {
                return Response.redirect(new URL("/dashboard", nextUrl));
            }

            return true;
        },
    },
    providers: [],
} satisfies NextAuthConfig;