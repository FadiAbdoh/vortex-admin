"use client";
import Link from "next/link"
import { usePathname } from "next/navigation"

type ListType = {
    title: string,
    path: string
    icon: React.ReactNode,
}

export default function MenuLink({ list, onClick }: { list: ListType, onClick?: () => void }) {
    const pathname = usePathname();
    const isActive = pathname === list.path;
    return (
        <Link
            href={list.path}
            onClick={onClick}
            className={`flex items-center gap-3 p-3.5 my-1 rounded-xl transition-colors ${isActive
                ? "bg-primary text-primary-foreground font-medium shadow-sm"
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
        >
            <span className="text-xl">{list.icon}</span>
            <span>{list.title}</span>
        </Link>
    )
}