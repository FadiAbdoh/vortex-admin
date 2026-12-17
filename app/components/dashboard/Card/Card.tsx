"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";
import { MdSupervisedUserCircle } from "react-icons/md";

interface CardProps {
    title?: string;
    number?: string;
    percentage?: number;
    subtitle?: string;
    highlightText?: string;
    isPositive?: boolean;
    icon?: ReactNode;
}

export default function Card({
    title = "Total Users",
    number = "0",
    percentage,
    subtitle,
    highlightText,
    isPositive = true,
    icon,
}: CardProps) {

    const resolvedPositive =
        percentage !== undefined ? percentage > 0 : isPositive;

    const resolvedHighlight =
        highlightText ??
        (percentage !== undefined
            ? `${percentage > 0 ? `+${percentage}%` : `${percentage}%`}`
            : "");

    const resolvedSubtitle =
        subtitle ??
        (percentage !== undefined ? "more than previous week" : "");

    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="p-5 rounded-xl bg-card border border-border hover:border-primary/40 transition-colors cursor-pointer w-full shadow-xs"
        >
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                    <span className="text-xl text-primary shrink-0">
                        {icon ?? <MdSupervisedUserCircle />}
                    </span>
                    <span className="text-sm font-medium text-muted-foreground">
                        {title}
                    </span>
                </div>

                <span className="text-2xl font-bold text-foreground">{number}</span>

                <span className="text-xs text-muted-foreground">
                    {resolvedHighlight && (
                        <span
                            className={`font-semibold ${resolvedPositive ? "text-success" : "text-danger"
                                }`}
                        >
                            {resolvedHighlight}
                        </span>
                    )}{" "}
                    {resolvedSubtitle}
                </span>
            </div>
        </motion.div>
    )
}