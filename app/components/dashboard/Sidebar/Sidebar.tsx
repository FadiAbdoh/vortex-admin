"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

import {
    MdDashboard,
    MdSupervisedUserCircle,
    MdShoppingBag,
    MdHelpCenter,
    MdLogout,
    MdClose,
} from "react-icons/md";
import MenuLink from "./MenuLink/MenuLink";
import BrandLogo from "../../BrandLogo/BrandLogo";
import { logoutAction } from "@/app/lib/actions/authActions";

const menuItems = [
    {
        title: "Pages",
        list: [
            { title: "Dashboard", path: "/dashboard", icon: <MdDashboard /> },
            { title: "Users", path: "/dashboard/users", icon: <MdSupervisedUserCircle />, adminOnly: true },
            { title: "Products", path: "/dashboard/products", icon: <MdShoppingBag /> },
        ],
    },
    {
        title: "User",
        list: [
            { title: "Help", path: "/dashboard/help", icon: <MdHelpCenter /> },
        ],
    },
];

interface SidebarProps {
    isOpen?: boolean;
    onClose?: () => void;
    user: {
        username: string;
        isAdmin: boolean;
        image?: string;
    };
}

const Sidebar = ({ isOpen = false, onClose, user }: SidebarProps) => {

    return (
        <>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        onClick={onClose}
                        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs md:hidden"
                    />
                )}
            </AnimatePresence>

            <aside
                className={`fixed top-0 left-0 z-50 h-screen w-64 bg-card border-r border-border p-5 flex flex-col justify-between transition-transform duration-300 ease-in-out md:sticky md:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="overflow-y-auto no-scrollbar pr-1">

                    <div className="flex items-center justify-between mb-6">
                        <BrandLogo />
                    </div>

                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <Image
                                src={user.image || '/noavatar.png'}
                                alt={user.username}
                                loading="eager"
                                width={45}
                                height={45}
                                className="rounded-full object-cover border border-border"
                            />
                            <div className="flex flex-col">
                                <span className="font-semibold text-sm text-foreground">
                                    {user.username}
                                </span>
                                <span
                                    className={`inline-flex items-center w-fit mt-0.5 px-2 py-0.5 rounded-md text-[11px] font-medium ${user.isAdmin
                                        ? "bg-primary/15 text-primary"
                                        : "bg-muted text-muted-foreground"
                                        }`}
                                >
                                    {user.isAdmin ? "Administrator" : "Staff Member"}
                                </span>
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground md:hidden cursor-pointer"
                            aria-label="Close Menu"
                        >
                            <MdClose className="text-xl" />
                        </button>
                    </div>

                    <ul className="list-none">
                        {menuItems.map((cat) => {
                            const visibleItems = cat.list.filter((item) => !item.adminOnly || user.isAdmin);

                            if (visibleItems.length === 0) return null;
                            return (
                                <li key={cat.title} className="mb-3">
                                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1 px-2">
                                        {cat.title}
                                    </span>
                                    {visibleItems.map((item) => (
                                        <MenuLink list={item} key={item.title} onClick={onClose} />
                                    ))}
                                </li>
                            )
                        })}
                    </ul>
                </div>

                <motion.button
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => logoutAction()}
                    className="flex items-center gap-3 p-3.5 rounded-xl text-danger hover:bg-danger/10 transition-colors cursor-pointer w-full font-medium mt-2"
                >
                    <MdLogout className="text-xl" />
                    <span>Logout</span>
                </motion.button>
            </aside>
        </>
    );
};

export default Sidebar;