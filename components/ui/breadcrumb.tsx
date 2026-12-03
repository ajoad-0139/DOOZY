"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";

const Breadcrumb = () => {
    const pathname = usePathname();
    const segments = pathname.split("/").filter(Boolean);

    return (
        <nav className="flex items-center gap-2 text-sm">
            <Link href="/dashboard" className="flex items-center gap-1 text-gray-500 hover:text-gray-800"> Dashboard </Link>

            {segments.slice(1).map((segment, index) => {
                const href = `/dashboard/${segments.slice(1, index + 2).join("/")}`;
                const isLast = index === segments.length - 2;
                const label = segment.replace(/-/g, " ").replace(/\b\w/g, char => char.toUpperCase());

                return (
                    <div key={href} className="flex items-center gap-2">
                        <ChevronRight size={15} className="text-gray-400" />
                        {isLast ? (
                            <span className="font-medium text-gray-800">{label}</span>
                        ) : (
                            <Link href={href} className="text-gray-500 hover:text-gray-800"> {label} </Link>
                        )}
                    </div>
                );
            })}
        </nav>
    );
};

export default Breadcrumb;