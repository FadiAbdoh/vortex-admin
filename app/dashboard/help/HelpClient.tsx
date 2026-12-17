
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    MdAdminPanelSettings,
    MdBadge,
    MdCheck,
    MdCheckCircle,
    MdContentCopy,
    MdExpandMore,
    MdHelpOutline,
    MdInventory2,
    MdLockOutline,
    MdOpenInNew,
    MdSearch,
    MdSecurity,
    MdSupportAgent,
    MdWarningAmber,
    MdErrorOutline,
} from "react-icons/md";

import {
    FadeIn,
    StaggerContainer,
    StaggerItem,
} from "@/app/components/MotionPrimitives";

// Types
interface HelpClientProps {
    currentRole: "admin" | "staff";
    username: string;
}

interface FaqItem {
    id: string;
    category:
    | "Permissions & Roles"
    | "Inventory"
    | "Account & Security";
    question: string;
    answer: string;
}

interface DemoAccount {
    role: string;
    badge: string;
    username: string;
    password: string;
    description: string;
    isAdmin: boolean;
}

interface PermissionItem {
    feature: string;
    admin: boolean;
    staff: boolean;
}

// FAQ Data
const faqData: FaqItem[] = [
    {
        id: "faq-1",
        category: "Permissions & Roles",
        question:
            "What is the difference between an Admin and a Staff Member?",
        answer:
            "Admins have full system control: they can manage all user accounts (create, edit, activate/deactivate, delete), and edit or delete any product in the catalog. Staff Members can create new products and edit only the products they personally created, but cannot delete products or access the Users management section.",
    },
    {
        id: "faq-2",
        category: "Permissions & Roles",
        question:
            "Why is the Edit or Delete button disabled on some products?",
        answer:
            "Vortex enforces dual-layer authorization (Role-based + Ownership-based). If you are signed in as a Staff Member, you can only modify products where you are listed as the creator. Product deletion is strictly restricted to Administrators to prevent accidental data loss.",
    },
    {
        id: "faq-3",
        category: "Inventory",
        question:
            "How are Low Stock and Out of Stock alerts calculated?",
        answer:
            "Products with 0 units in stock are flagged as 'Out of Stock' in red. Products with 1 to 15 units remaining are flagged as 'Low Stock' in amber and counted in the dashboard's restock alert indicator. Products above 15 units are marked as 'In Stock'.",
    },
    {
        id: "faq-4",
        category: "Inventory",
        question:
            "How is the total Inventory Value computed on the main dashboard?",
        answer:
            "Inventory Value is calculated dynamically in real time from MongoDB by summing (unit price × current stock quantity) across all listed products in the catalog.",
    },
    {
        id: "faq-5",
        category: "Account & Security",
        question:
            "What happens if an Admin deactivates a user account?",
        answer:
            "When an account's status is set to 'Inactive', that user is immediately blocked from signing in or performing actions in the dashboard until an Admin reactivates their account.",
    },
];

// Demo Accounts
const demoAccounts: DemoAccount[] = [
    {
        role: "Administrator",
        badge: "Full Access",
        username: "admin",
        password: "admin123",
        description:
            "Full access to Users CRUD, all Products CRUD, and system settings.",
        isAdmin: true,
    },
    {
        role: "Staff Member",
        badge: "Scoped Access",
        username: "staff",
        password: "staff123",
        description:
            "Can add products and edit own products only. Cannot delete items or manage users.",
        isAdmin: false,
    },
];

// Permission Matrix
const permissionMatrix: PermissionItem[] = [
    {
        feature: "View Dashboard Analytics & Reports",
        admin: true,
        staff: true,
    },
    {
        feature: "Create New Products",
        admin: true,
        staff: true,
    },
    {
        feature: "Edit Own Created Products",
        admin: true,
        staff: true,
    },
    {
        feature: "Edit Products Created by Others",
        admin: true,
        staff: false,
    },
    {
        feature: "Delete Products",
        admin: true,
        staff: false,
    },
    {
        feature: "Manage Users & Roles (CRUD)",
        admin: true,
        staff: false,
    },
];

export default function HelpClient({
    currentRole,
    username,
}: HelpClientProps) {
    const [searchQuery, setSearchQuery] = useState("");
    const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

    const [copiedField, setCopiedField] = useState<string | null>(null);
    const [copyError, setCopyError] = useState<string | null>(null);

    const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    // Cleanup Timer
    useEffect(() => {
        return () => {
            if (copyTimerRef.current) {
                clearTimeout(copyTimerRef.current);
            }
        };
    }, []);

    // FAQ Search
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filteredFaqs = faqData.filter((item) => {
        return (
            item.question.toLowerCase().includes(normalizedQuery) ||
            item.answer.toLowerCase().includes(normalizedQuery) ||
            item.category.toLowerCase().includes(normalizedQuery)
        );
    });

    // Copy Demo Credentials
    const handleCopy = async (text: string, key: string) => {
        try {
            await navigator.clipboard.writeText(text);

            setCopiedField(key);
            setCopyError(null);

            if (copyTimerRef.current) {
                clearTimeout(copyTimerRef.current);
            }

            copyTimerRef.current = setTimeout(() => {
                setCopiedField(null);
            }, 2000);
        } catch {
            setCopiedField(null);
            setCopyError(
                "Unable to copy. Please check your browser permissions."
            );
        }
    };

    return (
        <div className="flex flex-col gap-6">
            {/* Hero Banner */}
            <FadeIn>
                <div className="p-6 rounded-xl bg-card border border-border shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-5">

                    <div className="flex flex-col gap-2 max-w-2xl">

                        <div className="inline-flex items-center gap-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary w-fit">
                            <MdHelpOutline className="text-sm" />
                            <span>
                                Vortex Documentation & Support Center
                            </span>
                        </div>

                        <h1 className="text-2xl font-bold text-foreground">
                            How can we help you, {username}?
                        </h1>

                        <p className="text-sm text-muted-foreground leading-relaxed">
                            Explore role permissions, inventory rules, quick
                            shortcuts, and demo credentials for testing
                            Role-Based Access Control (RBAC).
                        </p>

                    </div>

                    {/* Current Role */}

                    <div className="flex items-center gap-3 p-3.5 rounded-xl bg-muted/60 border border-border shrink-0">

                        <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center text-xl">
                            {currentRole === "admin" ? (
                                <MdAdminPanelSettings />
                            ) : (
                                <MdBadge />
                            )}
                        </div>

                        <div className="flex flex-col">

                            <span className="text-[11px] uppercase tracking-wider text-muted-foreground font-semibold">
                                Your Current Role
                            </span>

                            <span className="text-sm font-bold text-foreground capitalize">
                                {currentRole === "admin"
                                    ? "Administrator"
                                    : "Staff Member"}
                            </span>

                        </div>
                    </div>

                </div>
            </FadeIn>
            {/* Quick Navigation Cards*/}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* Inventory */}
                <StaggerItem>
                    <Link
                        href="/dashboard/products"
                        className="group flex flex-col gap-2.5 p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all shadow-xs h-full"
                    >
                        <div className="flex items-center justify-between">

                            <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-lg">
                                <MdInventory2 />
                            </div>

                            <MdOpenInNew className="text-muted-foreground group-hover:text-primary transition-colors" />

                        </div>

                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            Inventory & Catalog
                        </h3>

                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Add new items, filter by creator, monitor stock
                            levels, and update product details.
                        </p>

                    </Link>
                </StaggerItem>
                {/* Users / Dashboard Overview */}
                <StaggerItem>
                    <Link
                        href={
                            currentRole === "admin"
                                ? "/dashboard/users"
                                : "/dashboard"
                        }
                        className="group flex flex-col gap-2.5 p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-all shadow-xs h-full"
                    >
                        <div className="flex items-center justify-between">
                            <div className="w-9 h-9 rounded-lg bg-success/10 text-success flex items-center justify-center text-lg">
                                <MdSecurity />
                            </div>
                            <MdOpenInNew className="text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                            {currentRole === "admin"
                                ? "User & Role Management"
                                : "Dashboard Overview"}
                        </h3>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            {currentRole === "admin"
                                ? "Create staff or admin accounts, toggle active status, and audit team access."
                                : "Monitor live inventory metrics, stock alerts, and category analytics."}
                        </p>
                    </Link>
                </StaggerItem>
                {/* Stock Alert */}
                <StaggerItem>
                    <div className="flex flex-col gap-2.5 p-5 rounded-xl bg-card border border-border shadow-xs h-full">

                        <div className="flex items-center justify-between">

                            <div className="w-9 h-9 rounded-lg bg-warning/10 text-warning flex items-center justify-center text-lg">
                                <MdWarningAmber />
                            </div>

                            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-warning/15 text-warning">
                                Threshold: 1–15
                            </span>

                        </div>

                        <h3 className="font-semibold text-foreground">
                            Stock Alert Rules
                        </h3>

                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Products with 0 units are marked Out of Stock.
                            Products with 1–15 units trigger a Low Stock
                            warning. Products above 15 units are In Stock.
                        </p>

                    </div>
                </StaggerItem>
            </StaggerContainer>
            {/* Main Content */}
            <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
                {/* FAQ Section */}
                <FadeIn
                    delay={0.15}
                    className="xl:col-span-3 flex flex-col gap-4"
                >
                    <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex flex-col gap-4">
                        {/*  */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div>
                                <h2 className="text-lg font-semibold text-foreground">
                                    Frequently Asked Questions
                                </h2>
                                <p className="text-xs text-muted-foreground">
                                    Quick answers about workflows, stock rules,
                                    and permissions
                                </p>
                            </div>
                            {/* Search Input */}
                            <div className="relative w-full sm:w-64">
                                <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-base" />
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    placeholder="Search help topics..."
                                    aria-label="Search frequently asked questions"
                                    className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-muted/60 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                                />
                            </div>
                        </div>
                        {/* Accordion */}
                        <div className="flex flex-col divide-y divide-border border border-border rounded-xl overflow-hidden">
                            {filteredFaqs.length === 0 ? (
                                <div
                                    className="p-8 text-center text-xs text-muted-foreground"
                                    role="status"
                                >
                                    No matching help topics found for
                                    &ldquo;{searchQuery}&rdquo;.
                                </div>
                            ) : (
                                filteredFaqs.map((faq) => {
                                    const isOpen = openFaqId === faq.id;
                                    const panelId = `panel-${faq.id}`;
                                    return (
                                        <div
                                            key={faq.id}
                                            className="bg-card"
                                        >
                                            <button
                                                type="button"
                                                aria-expanded={isOpen}
                                                aria-controls={panelId}
                                                onClick={() =>
                                                    setOpenFaqId(
                                                        isOpen ? null : faq.id
                                                    )
                                                }
                                                className="w-full flex items-center justify-between gap-3 p-4 text-left hover:bg-muted/40 transition-colors cursor-pointer"
                                            >
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">
                                                        {faq.category}
                                                    </span>
                                                    <span className="text-sm font-medium text-foreground">
                                                        {faq.question}
                                                    </span>
                                                </div>
                                                <MdExpandMore
                                                    aria-hidden="true"
                                                    className={`text-xl text-muted-foreground shrink-0 transition-transform duration-200 ${isOpen
                                                        ? "rotate-180 text-primary"
                                                        : ""
                                                        }`}
                                                />
                                            </button>
                                            <AnimatePresence initial={false}>
                                                {isOpen && (
                                                    <motion.div
                                                        id={panelId}
                                                        role="region"
                                                        aria-label={faq.question}
                                                        initial={{
                                                            height: 0,
                                                            opacity: 0,
                                                        }}
                                                        animate={{
                                                            height: "auto",
                                                            opacity: 1,
                                                        }}
                                                        exit={{
                                                            height: 0,
                                                            opacity: 0,
                                                        }}
                                                        transition={{
                                                            duration: 0.22,
                                                        }}
                                                        className="overflow-hidden"
                                                    >
                                                        <div className="px-4 pb-4 pt-1 text-xs text-muted-foreground leading-relaxed border-t border-border/50 bg-muted/20">
                                                            {faq.answer}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })

                            )}

                        </div>
                    </div>
                </FadeIn>

                {/* Right Section */}
                <div className="xl:col-span-2 flex flex-col gap-6">
                    {/* RBAC Permission Matrix */}
                    <FadeIn delay={0.2}>
                        <div className="p-5 rounded-xl bg-card border border-border shadow-xs">
                            <div className="flex items-center gap-2 mb-4">
                                <MdLockOutline className="text-lg text-primary" />
                                <h2 className="text-base font-semibold text-foreground">
                                    RBAC Permission Matrix
                                </h2>
                            </div>

                            <div className="overflow-x-auto">

                                <table className="w-full text-left border-collapse text-xs">

                                    <thead>

                                        <tr className="border-b border-border text-muted-foreground">

                                            <th
                                                scope="col"
                                                className="py-2.5 pr-2 font-semibold"
                                            >
                                                Action
                                            </th>

                                            <th
                                                scope="col"
                                                className="py-2.5 px-2 font-semibold text-center"
                                            >
                                                Admin
                                            </th>

                                            <th
                                                scope="col"
                                                className="py-2.5 pl-2 font-semibold text-center"
                                            >
                                                Staff
                                            </th>

                                        </tr>

                                    </thead>

                                    <tbody className="divide-y divide-border">

                                        {permissionMatrix.map((row) => (

                                            <tr
                                                key={row.feature}
                                                className="hover:bg-muted/30"
                                            >

                                                <td className="py-2.5 pr-2 text-foreground font-medium">
                                                    {row.feature}
                                                </td>

                                                <td className="py-2.5 px-2 text-center">

                                                    {row.admin ? (

                                                        <MdCheckCircle
                                                            aria-label="Allowed"
                                                            className="inline text-base text-success"
                                                        />

                                                    ) : (

                                                        <span
                                                            aria-label="Not allowed"
                                                            className="text-muted-foreground"
                                                        >
                                                            —
                                                        </span>

                                                    )}

                                                </td>

                                                <td className="py-2.5 pl-2 text-center">

                                                    {row.staff ? (

                                                        <MdCheckCircle
                                                            aria-label="Allowed"
                                                            className="inline text-base text-success"
                                                        />

                                                    ) : (

                                                        <span
                                                            aria-label="Not allowed"
                                                            className="text-muted-foreground"
                                                        >
                                                            —
                                                        </span>

                                                    )}

                                                </td>

                                            </tr>

                                        ))}

                                    </tbody>

                                </table>

                            </div>
                        </div>
                    </FadeIn>
                    {/* Demo Accounts */}
                    <FadeIn delay={0.25}>
                        <div className="p-5 rounded-xl bg-card border border-border shadow-xs flex flex-col gap-3.5">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <MdSupportAgent className="text-lg text-primary" />
                                    <h2 className="text-base font-semibold text-foreground">
                                        Demo Test Accounts
                                    </h2>
                                </div>
                                <span className="text-[11px] text-muted-foreground">
                                    Click to copy
                                </span>
                            </div>
                            {/* Demo Accounts List */}
                            <div className="flex flex-col gap-3">
                                {demoAccounts.map((acc) => (
                                    <div
                                        key={acc.role}
                                        className="p-3.5 rounded-lg bg-muted/50 border border-border flex flex-col gap-2"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs font-bold text-foreground">
                                                {acc.role}
                                            </span>
                                            <span
                                                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${acc.isAdmin
                                                    ? "bg-primary/15 text-primary"
                                                    : "bg-success/15 text-success"
                                                    }`}
                                            >
                                                {acc.badge}
                                            </span>
                                        </div>
                                        <p className="text-[11px] text-muted-foreground">
                                            {acc.description}
                                        </p>
                                        {/* Credentials */}
                                        <div className="grid grid-cols-2 gap-2 pt-1">
                                            {/* Username */}
                                            <button
                                                type="button"
                                                aria-label={`Copy ${acc.role} username`}
                                                onClick={() =>
                                                    handleCopy(
                                                        acc.username,
                                                        `${acc.role}-username`
                                                    )
                                                }
                                                className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-md bg-card border border-border hover:border-primary/40 text-[11px] text-foreground transition-colors cursor-pointer"
                                            >
                                                <span className="truncate">
                                                    {acc.username}
                                                </span>
                                                {copiedField ===
                                                    `${acc.role}-username` ? (
                                                    <MdCheck
                                                        aria-hidden="true"
                                                        className="text-success shrink-0"
                                                    />
                                                ) : (
                                                    <MdContentCopy
                                                        aria-hidden="true"
                                                        className="text-muted-foreground shrink-0"
                                                    />
                                                )}
                                            </button>
                                            {/* Password */}
                                            <button
                                                type="button"
                                                aria-label={`Copy ${acc.role} password`}
                                                onClick={() =>
                                                    handleCopy(
                                                        acc.password,
                                                        `${acc.role}-pass`
                                                    )
                                                }
                                                className="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-md bg-card border border-border hover:border-primary/40 text-[11px] text-foreground transition-colors cursor-pointer"
                                            >
                                                <span className="truncate">
                                                    {acc.password}
                                                </span>
                                                {copiedField ===
                                                    `${acc.role}-pass` ? (
                                                    <MdCheck
                                                        aria-hidden="true"
                                                        className="text-success shrink-0"
                                                    />
                                                ) : (
                                                    <MdContentCopy
                                                        aria-hidden="true"
                                                        className="text-muted-foreground shrink-0"
                                                    />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            {/* Copy Feedback */}
                            <div
                                aria-live="polite"
                                aria-atomic="true"
                                className="min-h-4"
                            >
                                {copiedField && (
                                    <p className="text-[11px] text-success flex items-center gap-1">
                                        <MdCheckCircle />
                                        Copied successfully!
                                    </p>
                                )}
                                {copyError && (
                                    <p className="text-[11px] text-destructive flex items-center gap-1">
                                        <MdErrorOutline />
                                        {copyError}
                                    </p>
                                )}
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </div>
    );
}
