"use client";

import { usePathname } from "next/navigation";
import { MdMenu, MdOutlineChat, MdSearch } from "react-icons/md";
import ThemeToggle from "../../ThemeToggle";

interface NavbarProps {
  onMenuClick?: () => void,
}

function getPageTitle(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  const lastSegment = segments[segments.length - 1] || 'Dashboard';

  if (/^[a-f\d]{24}$/i.test(lastSegment)) {
    if(pathname.includes('/users/')) return 'User Details'
    if(pathname.includes("/products/")) return "Product Details";
    return 'Details';
  }

  if(lastSegment === "add") {
    if (pathname.includes("/users/")) return "Add User";
    if (pathname.includes("/products/")) return "Add Product";
  }

  return lastSegment
}

const Navbar = ({ onMenuClick }: NavbarProps) => {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-card border border-border shadow-xs">

      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg text-foreground hover:bg-muted md:hidden cursor-pointer"
          aria-label="Open Menu"
        >
          <MdMenu className="text-2xl" />
        </button>

        <div className="text-foreground font-bold capitalize text-lg">
          {pageTitle}
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-5">
        <div className="hidden sm:flex items-center gap-2 bg-muted px-3 py-2 rounded-lg border border-border">
          <MdSearch className="text-muted-foreground text-lg" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm text-foreground placeholder:text-muted-foreground w-32 lg:w-48"
          />
        </div>

        <div className="flex items-center gap-2 sm:gap-3 text-muted-foreground text-xl">
          <ThemeToggle />
          <MdOutlineChat className="cursor-pointer hover:text-foreground transition-colors hidden xs:block" />
        </div>
      </div>
    </div>
  );
};


export default Navbar;