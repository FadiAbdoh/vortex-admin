"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import {
    MdPersonAdd,
    MdVisibility,
    MdVisibilityOff,
    MdErrorOutline,
} from "react-icons/md";
import { addUser } from "@/app/lib/actions/userActions";

export interface AddUserFormValues {
    username: string;
    email: string;
    password: string;
    phone: string;
    isAdmin: string;
    isActive: string;
    address?: string;
}

export default function AddUserForm() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting }
    } = useForm<AddUserFormValues>({
        defaultValues: {
            username: "",
            email: "",
            password: "",
            phone: "",
            isAdmin: "false",
            isActive: "true",
            address: "",
        }
    });

    const onSubmit = async (data: AddUserFormValues) => {
        setServerError(null);

        const res = await addUser(data);
        if (!res.success) {
            setServerError(res.error || "Something went wrong.");
            return;
        }

        router.push("/dashboard/users");
        router.refresh();
    }

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="grid grid-cols-1 md:grid-cols-2 gap-5"
        >
            {/*  */}
            {serverError && (
                <div className="md:col-span-2 p-3.5 rounded-xl bg-danger/15 border border-danger/30 text-danger text-xs font-medium flex items-center gap-2">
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
                <input
                    type="text"
                    id="username"
                    placeholder="e.g. fadi_abdoh"
                    {...register("username", {
                        required: 'Username is required',
                        minLength: {
                            value: 3,
                            message: 'Username must be at least 3 characters'
                        },
                        maxLength: {
                            value: 20,
                            message: 'Username cannot exceed 20 characters'
                        }
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${errors.username
                        ? 'border-danger focus:ring-danger/40'
                        : 'border-border focus:ring-primary/50 focus:border-primary'
                        }`}
                />
                {errors.username && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.username.message}
                    </span>
                )}
            </div>

            {/* email */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="email"
                    className="text-xs font-semibold text-foreground"
                >
                    Email Address <span className="text-danger">*</span>
                </label>
                <input
                    type="email"
                    id="email"
                    placeholder="e.g. fadi@vortex.dev"
                    {...register("email", {
                        required: 'Email address is required',
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: 'Please enter a valid email address',
                        }
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${errors.email
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.email && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.email.message}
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
                    <input
                        type={showPassword ? 'text' : 'password'}
                        id="password"
                        placeholder="••••••••"
                        {...register('password', {
                            required: "Password is required",
                            minLength: {
                                value: 6,
                                message: "Password must be at least 6 characters",
                            },
                        })}
                        className={`w-full px-3.5 py-2.5 pr-10 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${errors.password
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

            {/* Phone */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="phone"
                    className="text-xs font-semibold text-foreground"
                >
                    Phone Number
                </label>
                <input
                    type="tel"
                    id="phone"
                    placeholder="e.g. +962 79 000 0000"
                    {...register("phone", {
                        validate: (value) => {
                            if (!value?.trim()) return true;

                            if (!/^\+?[0-9\s\-()]+$/.test(value)) {
                                return "Invalid phone number format";
                            }

                            const digitsOnly = value.replace(/\D/g, "");

                            if (digitsOnly.length < 8) {
                                return "Phone number must contain at least 8 digits";
                            }
                            if (digitsOnly.length > 15) {
                                return "Phone number cannot exceed 15 digits";
                            }
                            if (/^0+$/.test(digitsOnly)) {
                                return "Please enter a valid phone number";
                            }

                            return true;
                        },
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 transition-all ${errors.phone
                        ? "border-danger focus:ring-danger/40"
                        : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.phone && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.phone.message}
                    </span>
                )}
            </div>

            {/* Is Admin? */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="isAdmin"
                    className="text-xs font-semibold text-foreground"
                >
                    Role (Is Admin?)
                </label>
                <select
                    id="isAdmin"
                    {...register('isAdmin')}
                    className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
                >
                    <option value="false">Staff / Client (Regular User)</option>
                    <option value="true">Administrator (Full Access)</option>
                </select>
            </div>

            {/* Is Active? */}
            <div className="flex flex-col gap-1.5">
                <label
                    htmlFor="isActive"
                    className="text-xs font-semibold text-foreground"
                >
                    Account Status (Is Active?)
                </label>
                <select
                    id="isActive"
                    {...register('isActive')}
                    className="px-3.5 py-2.5 rounded-xl bg-background border border-border text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
                >
                    <option value="true">Active</option>
                    <option value="false">Passive (Suspended)</option>
                </select>
            </div>

            {/* Address */}
            <div className="flex flex-col gap-1.5 md:col-span-2">
                <label
                    htmlFor="address"
                    className="text-xs font-semibold text-foreground"
                >
                    Address
                </label>
                <textarea
                    id="address"
                    rows={4}
                    placeholder="Street address, city, country..."
                    {...register("address", {
                        validate: (value) =>
                            !value?.trim() ||
                            value.trim().length > 0 ||
                            "Address cannot be spaces only",
                    })}
                    className={`px-3.5 py-2.5 rounded-xl bg-background border text-sm
                        text-foreground placeholder:text-muted-foreground
                        focus:outline-none focus:ring-2 transition-all resize-none
                        ${errors.address
                            ? "border-danger focus:ring-danger/40"
                            : "border-border focus:ring-primary/50 focus:border-primary"
                        }`}
                />
                {errors.address && (
                    <span className="inline-flex items-center gap-1 text-xs text-danger">
                        <MdErrorOutline className="shrink-0" />
                        {errors.address.message}
                    </span>
                )}
            </div>

            {/* submit and cancel */}
            <div className="md:col-span-2 flex items-center justify-end gap-3 pt-2">
                <Link
                    href="/dashboard/users"
                    className="px-4 py-2.5 rounded-xl text-sm font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors"
                >
                    Cancel
                </Link>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity shadow-xs cursor-pointer disabled:cursor-not-allowed"
                >
                    <MdPersonAdd className="text-lg" />
                    <span>{isSubmitting ? "Creating..." : "Create User"}</span>
                </button>
            </div>

        </form>
    )
}