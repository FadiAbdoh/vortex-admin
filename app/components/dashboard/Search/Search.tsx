"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { MdSearch } from "react-icons/md";

export default function Search({ placeholder }: { placeholder: string }) {

    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const handleSearch = (term: string) => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        timeoutRef.current = setTimeout(() => {
            const params = new URLSearchParams(searchParams);
            params.set('page', '1');

            if (term.trim()) params.set('q', term.trim());
            else params.delete('q');

            const queryString = params.toString();
            replace(queryString ? `${pathname}?${queryString}` : pathname);

        }, 300)
    }
    
    // Cleanup timer when component unmounts
    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    return (
        <div className="flex items-center gap-2 bg-muted px-3.5 py-2 rounded-xl border border-border focus-within:border-primary/50 transition-colors w-full sm:w-72">
            <MdSearch className="text-muted-foreground text-lg shrink-0" />
            <input
                type="text"
                placeholder={placeholder}
                defaultValue={searchParams.get("q")?.toString()}
                onChange={(e) => handleSearch(e.target.value)}
                className="bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground w-full"
            />
        </div>
    )
}