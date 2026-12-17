"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { MdDeleteOutline, MdVisibility, MdAdminPanelSettings, MdPerson, MdErrorOutline, MdWarningAmber } from "react-icons/md";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { deleteUser } from "@/app/lib/actions/userActions";

export interface UserItem {
    id: string;
    username: string;
    email: string;
    img?: string;
    createdAt: string;
    isAdmin: boolean;
    isActive: boolean;
}

export default function UsersTable({ users }: { users: UserItem[] }) {

    const router = useRouter();
    const [userToDelete, setUserToDelete] = useState<UserItem | null>(null);
    const [isDeleting, setIsDeleting] = useState(false);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const handleConfirmDelete = async () => {
        if (!userToDelete) return;

        setIsDeleting(true);
        setErrorMsg(null);

        const res = await deleteUser(userToDelete.id)

        setIsDeleting(false);
        setUserToDelete(null);

        if (!res.success) {
            setErrorMsg(res.error || "Failed to delete user.");
            return;
        }

        router.refresh();
    }

    return (

        <div className="flex flex-col gap-3">
            <AnimatePresence>
                {errorMsg && (
                    <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="p-3.5 rounded-xl bg-danger/15 border border-danger/30 text-danger text-xs font-medium flex items-center justify-between gap-2"
                    >
                        <div className="flex items-center gap-2">
                            <MdErrorOutline className="text-base shrink-0" />
                            <span>{errorMsg}</span>
                        </div>
                        <button
                            onClick={() => setErrorMsg(null)}
                            className="text-xs underline hover:opacity-80 cursor-pointer shrink-0"
                        >
                            Dismiss
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                    <thead>
                        <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                            <th className="py-3.5 px-3 font-semibold">Name</th>
                            <th className="py-3.5 px-3 font-semibold">Email</th>
                            <th className="py-3.5 px-3 font-semibold">Created At</th>
                            <th className="py-3.5 px-3 font-semibold">Role</th>
                            <th className="py-3.5 px-3 font-semibold">Status</th>
                            <th className="py-3.5 px-3 font-semibold text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-sm">
                        <AnimatePresence mode="popLayout">
                            {users.length === 0 ? (
                                <motion.tr
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                >
                                    <td
                                        colSpan={6}
                                        className="py-10 text-center text-muted-foreground"
                                    >
                                        No users found matching your search.
                                    </td>
                                </motion.tr>
                            ) : (
                                users.map((user, index) => {
                                    const isDemoAccount =
                                        user.username === "admin" || user.username === "staff";

                                    return (
                                        <motion.tr
                                            key={user.id}
                                            layout
                                            initial={{ opacity: 0, y: 12 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.97 }}
                                            transition={{
                                                duration: 0.3,
                                                delay: index * 0.05,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className="group hover:bg-muted/50 transition-colors"
                                        >
                                            <td className="py-3.5 px-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="relative w-9 h-9 rounded-full overflow-hidden border border-border shrink-0">
                                                        <Image
                                                            src={user.img || "/noavatar.png"}
                                                            alt={`${user.username}'s image`}
                                                            fill
                                                            sizes="35px"
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                                                            {user.username}
                                                        </span>
                                                        {isDemoAccount && (
                                                            <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-muted text-muted-foreground border border-border">
                                                                Demo
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-3.5 px-3 text-muted-foreground">
                                                {user.email}
                                            </td>
                                            <td className="py-3.5 px-3 text-muted-foreground text-xs">
                                                {user.createdAt}
                                            </td>
                                            {/* role */}
                                            <td className="py-3.5 px-3">
                                                <span
                                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium ${user.isAdmin
                                                        ? "bg-primary/15 text-primary"
                                                        : "bg-muted text-muted-foreground"
                                                        }`}
                                                >
                                                    {user.isAdmin ? (
                                                        <>
                                                            <MdAdminPanelSettings className="text-sm" /> Admin
                                                        </>
                                                    ) : (
                                                        <>
                                                            <MdPerson className="text-sm" /> Client
                                                        </>
                                                    )}
                                                </span>
                                            </td>
                                            {/* status */}
                                            <td className="py-3.5 px-3">
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${user.isActive
                                                        ? "bg-success/15 text-success"
                                                        : "bg-danger/15 text-danger"
                                                        }`}
                                                >
                                                    <span
                                                        className={`w-1.5 h-1.5 rounded-full ${user.isActive ? "bg-success animate-pulse" : "bg-danger"
                                                            }`}
                                                    />
                                                    {user.isActive ? "Active" : "Passive"}
                                                </span>
                                            </td>
                                            <td className="py-3.5 px-3">
                                                <div className="flex items-center justify-end gap-2">
                                                    <Link href={`/dashboard/users/${user.id}`}>
                                                        <motion.button
                                                            whileHover={{ scale: 1.05 }}
                                                            whileTap={{ scale: 0.95 }}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-success/15 text-success hover:bg-success hover:text-white transition-colors cursor-pointer"
                                                        >
                                                            <MdVisibility className="text-sm" />
                                                            <span>View</span>
                                                        </motion.button>
                                                    </Link>
                                                    <motion.button
                                                        type="button"
                                                        onClick={() => {
                                                            setErrorMsg(null);
                                                            setUserToDelete(user);
                                                        }}
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-danger/15 text-danger hover:bg-danger hover:text-white transition-colors cursor-pointer"
                                                    >
                                                        <MdDeleteOutline className="text-sm" />
                                                        <span>Delete</span>
                                                    </motion.button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            {/*  */}
            <AnimatePresence>
                {userToDelete && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="w-full max-w-md p-6 rounded-2xl bg-card border border-border shadow-xl flex flex-col gap-4"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-xl bg-danger/15 text-danger">
                                    <MdWarningAmber className="text-2xl" />
                                </div>
                                <div>
                                    <h3 className="text-base font-bold text-foreground">
                                        Delete User Account
                                    </h3>
                                    <p className="text-xs text-muted-foreground">
                                        This action cannot be undone.
                                    </p>
                                </div>
                            </div>

                            <p className="text-sm text-muted-foreground">
                                Are you sure you want to permanently delete{" "}
                                <span className="font-semibold text-foreground">
                                    {userToDelete.username}
                                </span>{" "}
                                ({userToDelete.email})?
                            </p>

                            <div className="flex items-center justify-end gap-2.5 pt-2">
                                <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={() => setUserToDelete(null)}
                                    className="px-4 py-2 rounded-xl text-xs font-medium bg-muted hover:bg-muted/80 text-foreground transition-colors cursor-pointer disabled:opacity-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    disabled={isDeleting}
                                    onClick={handleConfirmDelete}
                                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-danger text-white hover:opacity-90 transition-opacity cursor-pointer disabled:opacity-50"
                                >
                                    {isDeleting ? "Deleting..." : "Yes, Delete User"}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}