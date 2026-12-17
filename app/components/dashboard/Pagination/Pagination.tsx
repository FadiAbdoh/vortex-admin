"use client"
import { motion } from "framer-motion";
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { MdChevronLeft, MdChevronRight } from "react-icons/md";

interface PaginationProps {
    // total number of items 
    count: number,
    itemsPerPage?: number,

}

export default function Pagination({ count = 0, itemsPerPage = 5 }: PaginationProps) {

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const currentPage = parseInt(searchParams.get('page') || "1", 10);
    const totalPages = Math.max(1, Math.ceil(count / itemsPerPage));

    const hasPrev = currentPage > 1;
    const hasNext = currentPage < totalPages;

    const handleChangePage = (type: 'prev' | 'next') => {
        const params = new URLSearchParams(searchParams);
        const nextPage = type === 'prev' ? currentPage - 1 : currentPage + 1;
        params.set('page', nextPage.toString());

        const queryString = params.toString();
        replace(queryString ? `${pathname}?${queryString}` : pathname);
    }

    return (
        <div className="flex items-center justify-between pt-4 mt-2 border-t border-border">
            <span className="text-xs text-muted-foreground">
                Page <strong className="text-foreground">{currentPage}</strong> of{" "}
                <strong className="text-foreground">{totalPages}</strong> ({count} total)
            </span>

            <div className="flex items-center gap-2">
                <motion.button
                    whileHover={hasPrev ? { scale: 1.03 } : {}}
                    whileTap={hasPrev ? { scale: 0.96 } : {}}
                    disabled={!hasPrev}
                    onClick={() => handleChangePage("prev")}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted text-foreground border border-border hover:border-primary/40 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                    <MdChevronLeft className="text-base" />
                    <span>Previous</span>
                </motion.button>
                <motion.button
                    whileHover={hasNext ? { scale: 1.03 } : {}}
                    whileTap={hasNext ? { scale: 0.96 } : {}}
                    disabled={!hasNext}
                    onClick={() => handleChangePage("next")}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium bg-muted text-foreground border border-border hover:border-primary/40 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                    <span>Next</span>
                    <MdChevronRight className="text-base" />
                </motion.button>
            </div>
        </div>
    )
}