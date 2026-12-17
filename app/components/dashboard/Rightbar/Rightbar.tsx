"use client";

import React from "react";
import {
    motion,
    useMotionTemplate,
    useMotionValue,
    type Variants,
} from "framer-motion";
import { FaCodeBranch, FaGithub, FaRocket } from "react-icons/fa";
import { MdArrowOutward, MdCheckCircle } from "react-icons/md";

function SpotlightCard({
    children,
    glowColor = "rgba(99, 102, 241, 0.14)",
    className = "",
    variants,
}: {
    children: React.ReactNode;
    glowColor?: string;
    className?: string;
    variants?: Variants;
}) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({
        currentTarget,
        clientX,
        clientY,
    }: React.MouseEvent<HTMLDivElement>) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            variants={variants}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            onMouseMove={handleMouseMove}
            className={`group relative rounded-xl bg-card border border-border shadow-xs overflow-hidden transition-colors hover:border-primary/40 ${className}`}
        >
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
            radial-gradient(
              260px circle at ${mouseX}px ${mouseY}px,
              ${glowColor},
              transparent 80%
            )
          `,
                }}
            />
            <div className="relative z-10">{children}</div>
        </motion.div>
    );
}

const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.12,
            delayChildren: 0.1,
        },
    },
};

const cardVariants: Variants = {
    hidden: { opacity: 0, x: 24, scale: 0.97 },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            type: "spring",
            stiffness: 280,
            damping: 24,
        },
    },
};

const stackItems = [
    "Next.js App Router & Server Actions",
    "Tailwind CSS v4 + Dynamic Dark Mode",
    "MongoDB & NextAuth Ready",
];

export default function Rightbar() {
    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="sticky top-5 flex flex-col gap-5"
        >
            {/* 1. GitHub Repo Card */}
            <SpotlightCard
                variants={cardVariants}
                glowColor="rgba(99, 102, 241, 0.16)"
                className="p-5"
            >
                <FaGithub className="absolute -right-5 -bottom-5 text-8xl text-foreground/5 transition-all duration-500 ease-out group-hover:scale-125 group-hover:-rotate-12 group-hover:text-primary/10 pointer-events-none" />

                <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-xs text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                            <FaCodeBranch className="animate-pulse" /> Open Source
                        </span>
                        <span className="text-[11px] text-muted-foreground font-mono bg-muted px-2 py-0.5 rounded">
                            v1.0.0
                        </span>
                    </div>

                    <h3 className="font-bold text-base text-foreground leading-snug">
                        Explore the Source Code on GitHub
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                        Built with Next.js App Router, TypeScript, and Tailwind CSS v4. Check
                        out the repository structure, server actions, and clean UI
                        components.
                    </p>

                    <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        href="https://github.com/FadiAbdoh/vortex-admin"
                        aria-label="open github repository"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 w-fit px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium shadow-sm hover:opacity-95 transition-opacity mt-1"
                    >
                        <FaGithub className="text-sm" />
                        <span>View Repository</span>
                        <MdArrowOutward className="text-sm transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </motion.a>
                </div>
            </SpotlightCard>

            {/* 2. GitHub Profile Card */}
            <SpotlightCard
                variants={cardVariants}
                glowColor="rgba(16, 185, 129, 0.14)"
                className="p-5"
            >
                <div className="flex flex-col gap-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-success">
                        <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
                        </span>
                        <span>Developer Profile</span>
                    </div>

                    <h3 className="font-bold text-base text-foreground leading-snug">
                        More Full-Stack Projects & Contributions
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                        Follow my GitHub profile to see more modern web applications,
                        backend APIs, and open-source experiments.
                    </p>

                    <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.96 }}
                        href="https://github.com/FadiAbdoh"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn inline-flex items-center gap-2 w-fit px-4 py-2 rounded-lg bg-muted text-foreground border border-border text-xs font-medium hover:border-primary/40 transition-colors mt-1"
                    >
                        <FaGithub className="text-sm" />
                        <span>Follow on GitHub</span>
                        <MdArrowOutward className="text-sm transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </motion.a>
                </div>
            </SpotlightCard>

            {/* 3. System Architecture Card */}
            <SpotlightCard
                variants={cardVariants}
                glowColor="rgba(245, 158, 11, 0.14)"
                className="p-5"
            >
                <div className="flex flex-col gap-3">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-xs text-warning">
                        <motion.span
                            animate={{ y: [0, -2, 0], x: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                        >
                            <FaRocket />
                        </motion.span>
                        System Architecture
                    </span>

                    <h3 className="font-bold text-sm text-foreground leading-snug">
                        Dashboard Stack & Status
                    </h3>

                    <ul className="flex flex-col gap-2.5 text-xs text-muted-foreground mt-1">
                        {stackItems.map((item, idx) => (
                            <motion.li
                                key={item}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.45 + idx * 0.1 }}
                                whileHover={{ x: 4 }}
                                className="flex items-center gap-2 cursor-default"
                            >
                                <MdCheckCircle className="text-success text-sm shrink-0" />
                                <span>{item}</span>
                            </motion.li>
                        ))}
                    </ul>
                </div>
            </SpotlightCard>
        </motion.div>
    );
}