"use client";

import { motion } from "framer-motion";
import BrandLogo from "../../BrandLogo/BrandLogo";
import { FaGithub, FaHeart } from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";
import Link from "next/link";

export default function Footer() {
    // const currentYear = new Date().getFullYear();

    return (
        <motion.footer
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-auto rounded-xl bg-card border border-border px-5 py-4 shadow-xs"
        >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
                {/* left */}
                <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
                    <BrandLogo showText={false} />
                    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs text-muted-foreground">
                        <span className="font-semibold text-foreground">
                            Vortex Admin
                        </span>
                        <span className="hidden sm:inline text-border">•</span>
                        <span>
                            © 2026 Crafted with{" "}
                            <FaHeart className="inline text-danger mx-0.5 animate-pulse" />{" "}
                            by{" "}
                            <a
                                href="https://github.com/FadiAbdoh"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-foreground hover:text-primary transition-colors underline-offset-4 hover:underline"
                            >
                                Fadi Abdoh
                            </a>
                        </span>
                    </div>
                </div>
                {/*  */}
                <div className="flex items-center gap-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted/70 border border-border text-[11px] font-medium text-muted-foreground">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
                        </span>
                        <span>All Systems Operational</span>
                        <span className="text-border">|</span>
                        <span className="font-mono text-foreground">v1.0.0</span>
                    </div>
                </div>
                {/* right */}
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground">
                    <Link
                        href="/dashboard"
                        className="hover:text-foreground transition-colors"
                    >
                        Overview
                    </Link>
                    <Link
                        href="/dashboard/users"
                        className="hover:text-foreground transition-colors"
                    >
                        Users
                    </Link>
                    <Link
                        href="/dashboard/products"
                        className="hover:text-foreground transition-colors"
                    >
                        Products
                    </Link>

                    <span className="hidden sm:inline text-border">|</span>

                    <motion.a
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.96 }}
                        href="https://github.com/FadiAbdoh/vortex-admin"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground text-foreground border border-border transition-colors font-medium"
                    >
                        <FaGithub className="text-sm" />
                        <span>Source</span>
                        <MdArrowOutward className="text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </motion.a>
                </div>
            </div>
        </motion.footer>
    )
}