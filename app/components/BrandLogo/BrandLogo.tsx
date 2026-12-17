"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function BrandLogo({ showText = true }: { showText?: boolean }) {
    return (
        <Link href="/" className="inline-flex items-center gap-2.5 group">
            <motion.div
                whileHover={{ rotate: 180, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-sm shrink-0"
            >
                <svg
                    viewBox="0 0 64 64"
                    fill="none"
                    className="w-6 h-6"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M19 20L32 45L45 20"
                        stroke="#ffffff"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <path
                        d="M25.5 20L32 32.5L38.5 20"
                        stroke="#e0e7ff"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity="0.85"
                    />
                </svg>
            </motion.div>

            {showText && (
                <div className="flex flex-col">
                    <span className="font-bold text-base tracking-tight text-foreground leading-none">
                        Vortex<span className="text-primary">.</span>
                    </span>
                    <span className="text-[10px] font-medium text-muted-foreground tracking-widest uppercase mt-0.5">
                        Admin Panel
                    </span>
                </div>
            )}
        </Link>
    );
}