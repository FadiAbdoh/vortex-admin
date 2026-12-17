"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { authenticate } from "@/app/lib/actions/authActions";
import {
    MdLogin,
    MdVisibility,
    MdVisibilityOff,
    MdErrorOutline,
    MdPersonOutline,
    MdLockOutline,
    MdAdminPanelSettings,
    MdBadge,
} from "react-icons/md";

export interface LoginFormValues {
    username: string;
    password: string;
}

const DEMO_ACCOUNTS = {
    admin: {
        username: "admin",
        password: "password123",
    },
    staff: {
        username: "staff",
        password: "password123",
    },
};

export default function LoginForm() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const [demoLoading, setDemoLoading] = useState<"admin" | "staff" | null>(null);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<LoginFormValues>({
        defaultValues: {
            username: "",
            password: "",
        },
    });

    const executeLogin = async (data: LoginFormValues) => {
        setServerError(null);

        const res = await authenticate(data.username.trim(), data.password);

        if(!res.success) {
            setServerError( res.error || "Invalid credentials.");
            return;
        }
        router.push("/dashboard");
        router.refresh();
    };

    // login as admin or user(Staff)
    const handleQuickDemoLogin = async (role: "admin" | "staff") => {
        const creds = DEMO_ACCOUNTS[role];
        setDemoLoading(role);

        setValue("username", creds.username, { shouldValidate: true });
        setValue("password", creds.password, { shouldValidate: true });

        try {
            await executeLogin({
                username: creds.username,
                password: creds.password,
            });
        } finally {
            setDemoLoading(null);
        }
    };

    const isBusy = isSubmitting || demoLoading !== null;

    return (
        <form
            onSubmit={handleSubmit(executeLogin)}
            noValidate
            className="flex flex-col gap-5"
        >
            {/* server error */}
            {serverError && (
                <div className="p-3 rounded-xl bg-danger/15 border border-danger/30 text-danger text-xs font-medium flex items-center gap-2">
                    <MdErrorOutline className="text-base shrink-0" />
                    <span>{serverError}</span>
                </div>
            )}

            {/* Username */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="username"
                    className="text-xs font-semibold text-foreground"
                >
                    Username <span className="text-danger">*</span>
                </label>
                <div className="relative">
                    <MdPersonOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-muted-foreground" />
                    <input
                        type="text"
                        id="username"
                        autoComplete="username"
                        placeholder="Enter your username"
                        disabled={isBusy}
                        {...register("username", {
                            required: "Username is required",
                            validate: (v) =>
                                v.trim().length >= 3 ||
                                "Username must be at least 3 characters",
                        })}
                        className={`w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all disabled:opacity-60 ${errors.username
                            ? "border-danger focus:ring-danger/40"
                            : "border-border focus:ring-primary/50 focus:border-primary"
                            }`}
                    />
                </div>
                {errors.username && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.username.message}
                    </span>
                )}
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="password"
                    className="text-xs font-semibold text-foreground"
                >
                    Password <span className="text-danger">*</span>
                </label>

                <div className="relative">
                    <MdLockOutline className="absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-muted-foreground" />
                    <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        autoComplete="current-password"
                        placeholder="••••••••"
                        disabled={isBusy}
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters",
                            },
                        })}
                        className={`w-full pl-10 pr-10 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all disabled:opacity-60 ${errors.password
                            ? "border-danger focus:ring-danger/40"
                            : "border-border focus:ring-primary/50 focus:border-primary"
                            }`}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                    >
                        {showPassword ? (
                            <MdVisibilityOff className="text-lg" />
                        ) : (
                            <MdVisibility className="text-lg" />
                        )}
                    </button>
                </div>
                {errors.password && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.password.message}
                    </span>
                )}
            </div>

            {/*  */}
            <button
                type="submit"
                disabled={isBusy}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity shadow-sm cursor-pointer disabled:cursor-not-allowed"
            >
                <MdLogin className="text-lg" />
                <span>{isSubmitting ? "Signing in..." : "Sign In"}</span>
            </button>
            {/*  */}
            <div className="relative flex items-center py-0.5">
                <div className="flex-grow border-t border-border" />
                <span className="shrink mx-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">
                    Instant Portfolio Demo
                </span>
                <div className="flex-grow border-t border-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleQuickDemoLogin("admin")}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary/15 hover:bg-primary hover:text-primary-foreground text-primary border border-primary/30 text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    <MdAdminPanelSettings className="text-base shrink-0" />
                    <span>
                        {demoLoading === "admin" ? "Signing in..." : "Sign in as Admin"}
                    </span>
                </button>

                <button
                    type="button"
                    disabled={isBusy}
                    onClick={() => handleQuickDemoLogin("staff")}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-muted hover:bg-muted/80 text-foreground border border-border text-xs font-semibold transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    <MdBadge className="text-base text-muted-foreground shrink-0" />
                    <span>
                        {demoLoading === "staff" ? "Signing in..." : "Sign in as Staff"}
                    </span>
                </button>
            </div>


        </form>
    );
}